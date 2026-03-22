using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using NimbusBank.Orchestrator.Controllers;
using NimbusBank.Orchestrator.Services.Agents;
using Moq;
using Xunit;

namespace NimbusBank.Orchestrator.Tests
{
    public class ChatControllerTests
    {
        private readonly ChatController _controller;
        private readonly MasterAgent _masterAgent;

        public ChatControllerTests()
        {
            _masterAgent = new MasterAgent(new LoanDetailsAgent());
            _controller = new ChatController(_masterAgent);
        }

        [Fact]
        public async Task ProcessIntent_ReturnsBadRequest_WhenPromptIsNull()
        {
            // Act
            var request = new ChatRequest { UserPrompt = null };
            var result = await _controller.ProcessIntent(request);

            // Assert
            var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
            Assert.Contains("UserPrompt is required", badRequestResult.Value.ToString());
        }

        [Fact]
        public async Task ProcessIntent_ReturnsOk_WhenPromptIsValid()
        {
            // Act
            var request = new ChatRequest { UserPrompt = "Tell me about home loans" };
            var result = await _controller.ProcessIntent(request);

            // Assert
            var okResult = Assert.IsType<OkObjectResult>(result);
            Assert.Contains("200 OK", okResult.Value.ToString());
            Assert.Contains("LoanDetailsAgent", okResult.Value.ToString());
        }
    }
}
