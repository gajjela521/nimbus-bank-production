import { RagService } from '../src/services/RagService';

describe('RagService', () => {
  let ragService: RagService;

  beforeEach(() => {
    ragService = new RagService();
  });

  describe('retrieveContext', () => {
    it('throws error when query is empty', () => {
      expect(() => ragService.retrieveContext('')).toThrow('Query parameter cannot be empty');
    });

    it('returns auto loan context when query includes "car"', () => {
      const result = ragService.retrieveContext('I want to buy a car');
      expect(result).toContain('For purchasing new or used vehicles');
      expect(result).not.toContain('Nimbus Rewards Card');
      expect(result).not.toContain('loan with competitive interest rates starting at 6.5%');
    });

    it('returns credit card context when query includes "credit"', () => {
      const result = ragService.retrieveContext('what credit cards do you offer?');
      expect(result).toContain('Nimbus Rewards Card');
      expect(result).not.toContain('Auto Loans');
    });

    it('returns home loan context when query includes "mortgage"', () => {
      const result = ragService.retrieveContext('how to get a mortgage');
      expect(result).toContain('home loans with competitive interest rates');
      expect(result).not.toContain('Auto Loans');
    });

    it('returns all context as default fallback', () => {
      const result = ragService.retrieveContext('hello');
      expect(result).toContain('Home Loans');
      expect(result).toContain('Auto Loans');
      expect(result).toContain('Credit Cards');
    });
  });
});
