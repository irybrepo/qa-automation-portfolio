import allure
from playwright.sync_api import APIRequestContext


@allure.feature("API Users")
@allure.title("Get list of users on page 2")
def test_get_users_list(playwright):
    api_context: APIRequestContext = playwright.request.new_context(base_url="https://reqres.in")
    response = api_context.get("/api/users?page=2")

    assert response.status == 200
    body = response.json()
    assert len(body["data"]) > 0
