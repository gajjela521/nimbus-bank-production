using Microsoft.AspNetCore.Mvc;
using NimbusBank.Orchestrator.Services.Agents;
using System.Threading.Tasks;

namespace NimbusBank.Orchestrator.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public class ChatController : ControllerBase
    {
        private readonly MasterAgent _masterAgent;

        public ChatController(MasterAgent masterAgent)
        {
            _masterAgent = masterAgent;
        }

        [HttpPost("process")]
        public async Task<IActionResult> ProcessIntent([FromBody] ChatRequest request)
        {
            if (request == null || string.IsNullOrWhiteSpace(request.UserPrompt))
            {
                return BadRequest(new { Error = "UserPrompt is required to perform Orchestrator routing." });
            }

            try
            {
                var result = await _masterAgent.OrchestrateAsync(request.UserPrompt);
                
                return Ok(new { Output = result, Status = "200 OK" });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { Error = "Orchestration Failed", Details = ex.Message });
            }
        }
    }

    public class ChatRequest
    {
        public string UserPrompt { get; set; } = string.Empty;
    }
}
