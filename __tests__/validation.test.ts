
import { validateEmail, validatePassword, validateAuthForm } from '../src/utils/validation';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('validates correct email', () => {
      const result = validateEmail('test@example.com');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('rejects empty email', () => {
      const result = validateEmail('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Email is required');
    });

    it('rejects invalid email format', () => {
      const result = validateEmail('invalid-email');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Invalid email format');
    });
  });

  describe('validatePassword', () => {
    it('validates correct password', () => {
      const result = validatePassword('password123');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('rejects empty password', () => {
      const result = validatePassword('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Password is required');
    });

    it('rejects short password', () => {
      const result = validatePassword('12345');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Password must be at least 6 characters');
    });
  });

  describe('validateAuthForm', () => {
    it('validates correct form', () => {
      const result = validateAuthForm('test@example.com', 'password123');
      expect(result.isValid).toBe(true);
      expect(result.emailError).toBeUndefined();
      expect(result.passwordError).toBeUndefined();
    });

    it('returns all errors for invalid form', () => {
      const result = validateAuthForm('', '123');
      expect(result.isValid).toBe(false);
      expect(result.emailError).toBe('Email is required');
      expect(result.passwordError).toBe('Password must be at least 6 characters');
    });
  });
});
