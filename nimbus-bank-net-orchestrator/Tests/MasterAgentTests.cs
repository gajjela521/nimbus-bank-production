using System.Threading.Tasks;
using Xunit;
using NimbusBank.Orchestrator.Services.Agents;

namespace NimbusBank.Orchestrator.Tests
{
    public class MasterAgentTests
    {
        private readonly MasterAgent _masterAgent;
        private readonly LoanDetailsAgent _loanDetailsAgent;

        public MasterAgentTests()
        {
            _loanDetailsAgent = new LoanDetailsAgent();
            _masterAgent = new MasterAgent(_loanDetailsAgent);
        }

        [Theory]
        [InlineData("I need a home loan", "age constraint of 21-60")]
        [InlineData("tell me about mortgages", "age constraint of 21-60")]
        public async Task OrchestrateAsync_RoutesToLoanDetailsAgent_WhenPromptMentionsLoanOrMortgage(string prompt, string expectedContent)
        {
            // Act
            var result = await _masterAgent.OrchestrateAsync(prompt);

            // Assert
            Assert.Contains(expectedContent, result);
            Assert.Contains("LoanDetailsAgent", result);
        }

        [Theory]
        [InlineData("What is the interest rate?", "6.5% interest")]
        [InlineData("current rate details", "6.5% interest")]
        public async Task OrchestrateAsync_RoutesToLoanAmountAgent_WhenPromptMentionsInterestOrRate(string prompt, string expectedContent)
        {
            // Act
            var result = await _masterAgent.OrchestrateAsync(prompt);

            // Assert
            Assert.Contains(expectedContent, result);
            Assert.Contains("LoanAmountAgent", result);
        }

        [Fact]
        public async Task OrchestrateAsync_ReturnsFallback_WhenPromptIsGeneric()
        {
            // Act
            var result = await _masterAgent.OrchestrateAsync("Hello, who are you?");

            // Assert
            Assert.Equal("Master Orchestrator: Please clarify if you are asking about home loans, interest ratios, or credit limits.", result);
        }
    }
}
