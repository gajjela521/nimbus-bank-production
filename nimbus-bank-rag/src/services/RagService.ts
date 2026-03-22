export class RagService {
  private readonly KNOWLEDGE_BASE: string = `
# Nimbus Bank Policies

## 1. Home Loans
Nimbus Bank offers home loans with competitive interest rates starting at 6.5% p.a.
- Minimum Loan Amount: $50,000
- Maximum Loan Amount: $5,000,000
- Loan-to-Value (LTV) Ratio: Up to 80% for loans under $1M, 70% above $1M.
- Eligibility Requirements: 
  - Age between 21 and 60 years.
  - Credit score of 720 or above.
  - Steady income for the last 2 years.

## 2. Auto Loans
For purchasing new or used vehicles.
- Interest rate: 5.2% p.a. for new cars, 6.0% p.a. for used cars.
- Repayment period up to 7 years.

## 3. Credit Cards
- Nimbus Rewards Card: Zero annual fee, 2% cashback on groceries and dining.
- Nimbus Premium Travel Card: $150 annual fee, 3x points on travel, complimentary lounge access.
`;

  public retrieveContext(query: string): string {
    if (!query) {
      throw new Error("Query parameter cannot be empty");
    }

    const normalizedQuery = query.toLowerCase();

    if (normalizedQuery.includes("credit") || normalizedQuery.includes("card")) {
      return this.extractSection("Credit Cards");
    }
    if (normalizedQuery.includes("auto") || normalizedQuery.includes("car")) {
      return this.extractSection("Auto Loans");
    }
    if (normalizedQuery.includes("home") || normalizedQuery.includes("loan") || normalizedQuery.includes("mortgage")) {
      return this.extractSection("Home Loans");
    }

    return this.KNOWLEDGE_BASE.trim();
  }

  private extractSection(sectionKeyword: string): string {
    const lines = this.KNOWLEDGE_BASE.split("\n");
    let capturing = false;
    let extracted = [];

    for (const line of lines) {
      if (line.startsWith("##") && line.includes(sectionKeyword)) {
        capturing = true;
      } else if (line.startsWith("##") && capturing) {
        break;
      }

      if (capturing) {
        extracted.push(line);
      }
    }

    return extracted.length > 0 ? extracted.join("\n").trim() : this.KNOWLEDGE_BASE.trim();
  }
}
