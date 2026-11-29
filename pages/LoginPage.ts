import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // 1. Объявляем свойства класса и их типы (в Python мы делали это сразу в __init__)
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  // 2. Конструктор (аналог def __init__(self, page) в Python)
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // 3. Асинхронные методы действий на странице
  async goto() {
    // Перейдёт на baseURL из конфига (https://www.saucedemo.com)
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
