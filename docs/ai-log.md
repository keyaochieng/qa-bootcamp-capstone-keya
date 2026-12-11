# AI use log — Toolshop Release 2.4

I used ChatGPT as a support tool during this capstone. It helped me review the test plan, discuss Playwright locator and assertion choices, troubleshoot the API base URL, and draft test and documentation wording, including the defect reports and release recommendation.

## How I checked AI suggestions

- I compared suggested code with the actual files and page objects in my repository before using it.
- I ran the Playwright tests myself and used their real output as evidence. I did not treat an AI explanation as proof that a test passed or that a defect existed.
- I checked API behavior with the API responses and compared the UI behavior with the stated requirements and product owner answers.
- I kept unresolved requirements as assumptions and recorded the limitation that the live site may not be the Release 2.4 build.

## Example of checking an AI suggestion

An AI review suggested using `https://api-with-bugs.practicesoftwaretesting.com` for API tests of the `with-bugs` site. I checked this by using that API host in the search test and running it; the test passed. That result verified this API request, not every search behavior or the whole release.

## Limits

AI helped draft and review material, but it did not observe the live product or produce my test evidence. I am responsible for the test results, screenshots, defect classifications, and final release recommendation. Any claim in the final recommendation must match evidence in this repository.
