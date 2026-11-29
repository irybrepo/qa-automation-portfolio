import allure
from playwright.sync_api import Page, expect
from pages.login_page import LoginPage


@allure.feature("UI Authentication")
@allure.title("Successful login with valid credentials")
def test_successful_login(page: Page):
    login_page = LoginPage(page)
    login_page.open()
    login_page.login("standard_user", "secret_sauce")
    expect(page).to_have_url("https://www.saucedemo.com/inventory.html")


@allure.feature("UI Authentication")
@allure.title("Login fails for locked out user")
def test_locked_user_login(page: Page):
    login_page = LoginPage(page)
    login_page.open()
    login_page.login("locked_out_user", "secret_sauce")
    login_page.should_have_error("Sorry, this user has been locked out.")
