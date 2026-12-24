import { ValidationPipe } from '@nestjs/common';
export const validationPipe = new ValidationPipe({
  whitelist: true, // Strip properties that do not have decorators
  forbidNonWhitelisted: true, // Throw an error if non-whitelisted properties are present
  transform: true, // Automatically transform payloads to DTO instances
});
