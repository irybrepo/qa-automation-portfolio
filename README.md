# Playwright Test Automation Portfolio

![Playwright Tests](https://github.com)

Automated UI and API tests written in Python with Playwright.

## Tools Used

- **Python** - programming language
- **Playwright** - browser automation for UI tests
- **Pytest** - test runner
- **Requests** - API testing
- **Allure** - test reporting
- **GitHub Actions** - automatic test runs on every push

## Project Structure

```text
├── .github/workflows/ci.yml   # CI pipeline config
├── pages/login_page.py        # Login page locators and actions (POM)
├── tests/test_api_users.py    # API tests
├── tests/test_ui_login.py     # UI login tests
├── pytest.ini                 # Pytest config
└── requirements.txt           # Dependencies
```

## What Is Tested

- **UI (Swag Labs):** successful user login and error message on invalid credentials.
- **API:** user data retrieval and response status validation.

## How to Run Locally

```bash
git clone https://github.com
cd qa-automation-portfolio
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
playwright install chromium
pytest
```
