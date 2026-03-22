using System.Threading.Tasks;

namespace NimbusBank.Orchestrator.Services.Agents
{
    public class MasterAgent
    {
        private readonly LoanDetailsAgent _loanDetailsAgent;

        public MasterAgent(LoanDetailsAgent loanDetailsAgent)
        {
            _loanDetailsAgent = loanDetailsAgent;
        }

        public async Task<string> OrchestrateAsync(string userPrompt)
        {
            // Simulate Semantic Kernel's Auto-Function Calling or Sequence Routing.
            // 1. Intent Recognition
            var normalizedPrompt = userPrompt.ToLower();
            
            // 2. Conflict Handling and Routing (Simulation)
            if (normalizedPrompt.Contains("loan") || normalizedPrompt.Contains("mortgage"))
            {
                // Route to Servant Agent: LoanDetailsAgent
                return await _loanDetailsAgent.FetchSpecificPolicyDetails(userPrompt);
            }
            
            if (normalizedPrompt.Contains("interest") || normalizedPrompt.Contains("rate"))
            {
                return await _loanDetailsAgent.CalculateInterestRatio(userPrompt);
            }

            // Fallback general response mimicking a generic LLM completion call 
            // from the Master Orchestrator when semantic routing does not trigger any specific plugin
            return "Master Orchestrator: Please clarify if you are asking about home loans, interest ratios, or credit limits.";
        }
    }

    public class LoanDetailsAgent
    {
        // C# Plugin simulation querying the Java-Populated Azure AI Search Markdown Index
        public async Task<string> FetchSpecificPolicyDetails(string prompt)
        {
            // Simulated search call using VolatileMemory handling
            await Task.Delay(100); 
            return "Servant Agent [LoanDetailsAgent]: Based strictly on the fetched markdown context, Nimbus Bank requires an age constraint of 21-60 years and steady 2-year income.";
        }

        public async Task<string> CalculateInterestRatio(string prompt)
        {
            // Simulated financial calculator plugin (LTV / DTI ratios)
            await Task.Delay(100);
            return "Servant Agent [LoanAmountAgent]: The calculated current rates reflect 6.5% interest with up to 80% LTV.";
        }
    }
}
