# **FINAL COURSE COMPLETION PROJECT**

## **1. PROJECT OBJECTIVE**

Congratulations on completing the Software Quality Assurance and Test Automation course.

Throughout this course, you have learned and practised:

- Manual Testing and Software Testing Fundamentals

- Test Planning

- Test Scenario Preparation

- Test Case Preparation

- Bug Identification and Reporting

- API Testing using Postman

- Performance and Load Testing using JMeter

- End-to-End Automation using Playwright

- API Automation using Playwright

- End-to-End Automation using Cypress and Selenium

- Basics of security testing

Now it is time to apply these skills to a practical project.

The objective of this project is to evaluate your ability to understand an application, prepare testing documentation,
execute tests, identify defects, test APIs, evaluate application performance and automate important application
workflows.

This project represents the practical application of the concepts and tools covered throughout the course.

## **2. APPLICATION SELECTION**

Choose one application from the following list for your main QA project.

### **Available Applications**

#### **1. OrangeHRM**

- Application: https://opensource-demo.orangehrmlive.com/

- Type: Human Resource Management System

- Suggested Modules: Login, Admin, PIM, Leave, Recruitment and Employee Management.

#### **2. SauceDemo**

- Application: https://www.saucedemo.com/

- Type: E-commerce Application

- Suggested Modules: Login, Products, Sorting, Shopping Cart and Checkout.

#### **3. Automation Exercise**

- Application: https://automationexercise.com/

- Type: E-commerce Application

- Suggested Modules: Registration, Login, Products, Search, Cart and Checkout.

- API Resources: <u>https://automationexercise.com/api_list</u>

#### **4. Practice Software Testing**

- Application: https://practicesoftwaretesting.com/

- Type: E-commerce Application

- Suggested Modules: Registration, Login, Product Catalogue, Search, Cart and Checkout.

### **Application Selection Guidelines**

- Understand the application's purpose and business workflows.

- Explore the available modules before preparing test documentation.

- Select modules with sufficient functionality to test.

- Identify important positive and negative testing scenarios.

- Verify application availability and access before starting.

- Do not perform unauthorized security or load testing against public applications.

## **3. PROJECT REQUIREMENTS**

### **TASK 1: APPLICATION UNDERSTANDING AND TEST PLANNING**

Explore your selected application and understand its business purpose, features and workflows.

Prepare a Test Plan using the format provided during the course.

Your Test Plan must include:

1. Project Introduction

2. Application Overview

3. Testing Objectives

4. Scope of Testing

5. Features to be Tested

6. Features Not to be Tested

7. Testing Approach and Strategy

8. Testing Types

9. Test Environment

10. Testing Tools

11. Roles and Responsibilities

12. Entry and Exit Criteria

13. Risks and Assumptions

**Expected Deliverable:** Completed Test Plan document.

### **TASK 2: TEST SCENARIO PREPARATION**

Identify important functionalities and prepare test scenarios for the selected application.

Requirements:

- Cover all important functionalities within your selected scope.

- Include positive and negative scenarios.

- Include validation scenarios.

- Consider boundary conditions where applicable.

- Ensure every scenario is clear, meaningful and testable.

- Use the Test Scenario format provided during the course.

**Expected Deliverable:** Complete Test Scenario document.

### **TASK 3: TEST CASE PREPARATION**

Prepare detailed test cases based on your identified scenarios.

Requirements:

- Use the Test Case format provided during the course.

- Include Test Case ID and corresponding scenario reference.

- Define preconditions and test data.

- Write clear, step-by-step test steps.

- Include expected results.

- Assign appropriate priority.

- Maintain traceability between test scenarios and test cases.

Ensure your test cases cover both positive and negative testing.

#### **Expected Deliverables:**

1. Completed Test Case document.

2. Requirement Traceability Matrix (RTM), linking requirements or scenarios to test cases.

### **TASK 4: MANUAL TEST EXECUTION AND BUG REPORTING**

Execute your prepared test cases against the selected application.

Requirements:

- Execute all prepared test cases.

- Record actual results.

- Assign an execution status: Pass, Fail or Blocked.

- Identify and document defects wherever found.

- Prepare bug reports using the format provided during the course.

- Include clear reproduction steps.

- Document expected and actual results.

- Assign appropriate severity and priority.

- Specify the testing environment.

- Include screenshots or other supporting evidence.

- Re-test identified defects where possible.

#### **Expected Deliverables:**

1. Test Execution Report.

2. Bug Report document.

3. Screenshots or other supporting evidence for identified defects.

If no defects are found, submit your execution evidence and explain the coverage performed. Do not invent defects to
meet a requirement.

### **TASK 5: API TESTING USING POSTMAN**

#### **Practice Application: ReqRes**

Website: https://reqres.in/ API Documentation: <u>https://reqres.in/docs</u>

Use ReqRes to perform API testing using Postman.

Requirements:

1. Explore the available API endpoints.

2. Configure API authentication using the required API key.

3. Test GET, POST, PUT, PATCH and DELETE operations where supported.

4. Validate response status codes.

5. Validate response body and important fields.

6. Verify request and response headers.

7. Test authentication and authorization.

8. Prepare positive and negative API test scenarios.

9. Implement Postman assertions.

10. Organize requests into collections and folders.

11. Use environment variables for reusable configuration.

12. Validate error responses and missing or invalid input behaviour.

#### **Important ReqRes Instructions:**

- Follow the current ReqRes documentation to configure API authentication.

- Use the required x-api-key header.

- Use your own account and API configuration where required.

- Keep API keys private.

- Do not commit API keys or sensitive credentials to GitHub.

- Check the current API behaviour and documentation before preparing test cases.

#### **Expected Deliverables:**

1. Postman Collection.

2. API Test Scenarios.

3. API Test Execution Evidence.

4. API Test Report.

### **TASK 6: PERFORMANCE AND LOAD TESTING USING JMETER**

#### **Practice API: ReqRes**

Website: https://reqres.in/

Perform controlled performance testing using JMeter against ReqRes, within the service's permitted usage limits.

Requirements:

1. Identify an appropriate API endpoint.

2. Create a JMeter Test Plan.

3. Configure an HTTP Request.

4. Add required headers and authentication.

5. Configure the Thread Group.

6. Set the number of virtual users.

7. Configure ramp-up time and test duration.

8. Add response assertions.

9. Execute a small, controlled test.

10. Analyse response time, throughput and error percentage.

11. Identify and explain performance observations.

12. Prepare a Performance Test Report.

Your report should include:

- Testing Objective

- Target Endpoint

- Test Environment

- Number of Virtual Users

- Ramp-up Period

- Test Duration

- Average Response Time

- Minimum and Maximum Response Time

- Throughput

- Error Percentage

- Observations and Conclusion

#### **Important Restrictions:**

- Do not perform stress, spike or high-volume load testing against the public ReqRes service without explicit
  authorization.

- Stay within the limits of your account or plan.

- Do not attempt to overload the public service or bypass rate limits.

- For higher-volume load testing, use a locally hosted application or an environment where you have explicit permission.

#### **Expected Deliverables:**

1. JMeter Test Plan (.jmx file).

2. Test Execution Results.

3. Performance Test Report.

### **TASK 7: END-TO-END UI AUTOMATION**

#### **Preferred Tool: Playwright**

You may choose one of the following automation tools:

- Playwright (Preferred)

- Cypress

- Selenium

Automate important workflows of your selected main application.

Requirements:

1. Automate important positive and negative scenarios.

2. Implement Page Object Model (POM) where appropriate.

3. Maintain a reusable and organized framework structure.

4. Separate locators, page actions and test specifications appropriately.

5. Use reusable test data and configuration.

6. Include meaningful assertions.

7. Execute tests across supported browsers where applicable.

8. Configure parallel execution and retries appropriately.

9. Capture screenshots, traces or other debugging evidence.

10. Generate and submit an execution report.

11. Maintain meaningful test titles and readable code.

12. Avoid unnecessary hard-coded test data and duplicated logic.

Your automation should focus on meaningful business workflows rather than simply automating every button on the screen.

#### **Expected Deliverables:**

1. Complete UI Automation Source Code.

2. GitHub Repository.

3. Test Execution Report.

4. Screenshots or Trace Evidence where relevant.

## **4. FINAL PROJECT DELIVERABLES**

The following documents and files must be submitted as part of your final project.

### **A. QA Documentation**

1. Test Plan

2. Test Scenarios

3. Test Cases

4. Requirement Traceability Matrix (RTM)

### **B. Manual Testing**

1. Test Execution Report

2. Bug Reports, if defects are identified

3. Screenshots or Supporting Evidence

### **C. API Testing**

1. Postman Collection

2. API Test Scenarios

3. API Test Execution Evidence

4. API Test Report

### **D. Performance Testing**

1. JMeter Test Plan (.jmx)

2. JMeter Execution Results

3. Performance Test Report

### **E. Automation**

1. UI Automation Source Code

2. API Automation Source Code

3. Hybrid Test Workflow, where supported

4. GitHub Repository URL

5. UI and API Automation Execution Reports

## **5. GITHUB REPOSITORY REQUIREMENTS**

Your project must be properly organized and accessible for review.

Your repository should include:

- Clear folder structure.

- Meaningful file and folder names.

- README with project overview.

- Installation and execution instructions.

- Test reports or links to reports.

- Relevant screenshots and evidence.

- Postman Collection.

- JMeter Test Plan.

- Automation Source Code.

- Proper Git Commit History.

Do not commit passwords, API keys, access tokens or other sensitive credentials.

### **Suggested Folder Structure**

- None final-qa-project/ │ ├── documentation/ │ ├── test-plan/ │ ├── test-scenarios/ │ ├── test-cases/ │ ├── rtm/ │ ├──
  bug-reports/ │ └── execution-reports/ │ ├── postman/ │ └── api-collection.json │

<!-- Start of picture text -->
├── jmeter/<br>│ └── performance-test.jmx<br>│<br>├── automation/<br>│ ├── ui-tests/<br>│ ├── api-tests/<br>│ ├──
pages/<br>│ ├── services/<br>│ └── ...<br>│<br>├── evidence/<br>│ ├── screenshots/<br>│ └── reports/<br>│<br>└──
README.md<br><!-- End of picture text -->

This is a suggested structure. You may organize your automation framework according to the tool and architecture you
select.

## **6. FINAL SUBMISSION FORMAT**

Submit the following details along with your project.

**Student Name: Selected Main Application: Primary Automation Tool:**

### **Project Repository**

GitHub Repository URL:

### **QA Documentation**

- Test Plan:

- Test Scenarios:

- Test Cases:

- RTM:

### **Manual Testing**

- Test Execution Report:

- Bug Reports:

- Supporting Evidence:

### **API Testing**

- Postman Collection:

- API Test Report:

- Execution Evidence:

### **Performance Testing**

- JMeter Test Plan:

- Performance Test Report:

- Execution Results:

### **Automation**

- UI Automation Report:

- API Automation Report:

- Hybrid Testing Evidence (where applicable):

#### **Submission Date:**

All documents and reports must be accessible through your repository or clearly provided links. Ensure the submitted
reports correspond to the final version of your project.

## **7. PROJECT EVALUATION CRITERIA**

The final project will be evaluated based on the following criteria:

| **Evaluation Area**                     | **Weight** |
|-----------------------------------------|------------|
| Application Understanding and Test Plan | 10%        |
| Test Scenarios and Test Cases           | 15%        |
| Manual Execution and Bug Reporting      | 15%        |
| API Testing using Postman               | 15%        |
| Performance Testing using JMeter        | 10%        |
| UI Automation                           | 20%        |
| API Automation and Hybrid Testing       | 10%        |

| GitHub, Documentation and Presentation | 5%       |
|----------------------------------------|----------|
| **TOTAL**                              | **100%** |

### **Evaluation Expectations**

| **Area**       | **What Will Be Evaluated**                                    |
|----------------|---------------------------------------------------------------|
| Test Plan      | Completeness, clarity and realistic testing scope             |
| Test Scenarios | Coverage, relevance and clarity                               |
| Test Cases     | Steps, expected results, test data and priority               |
| RTM            | Traceability and coverage                                     |
| Manual Testing | Execution accuracy and evidence                               |
| Bug Reporting  | Reproducibility, clarity, severity and priority               |
| Postman        | Request configuration, assertions and coverage                |
| JMeter         | Correct configuration, result analysis and reporting          |
| UI Automation  | Framework structure, reliability and assertions               |
| API Automation | Reusability, validation and test coverage                     |
| Hybrid Testing | Correct interaction between UI and API                        |
| GitHub         | Organization, README, execution instructions and presentation |

## **8. IMPORTANT PROJECT INSTRUCTIONS**

1. This project is mandatory for course completion.

2. Follow the formats and templates provided during the course.

3. Complete the project using your own understanding and implementation.

4. Do not copy test cases or automation projects directly from online resources.

5. Every test case must have a clear purpose and expected result.

6. Automation must be executable. Merely submitting code is not sufficient.

7. Do not remove or skip failing tests simply to achieve a passing report.

8. Investigate failures and document their causes.

9. Maintain proper Git commits and project documentation.

10. Keep credentials and sensitive information secure.

11. Do not perform unauthorized load testing against public applications.

12. Submit all required deliverables before the announced deadline.

13. Be prepared to explain your testing approach, test cases, defects and automation framework during the final review.

## **9. FINAL PROJECT REVIEW AND DEMONSTRATION**

After submission, students may be asked to demonstrate their work.

Be prepared to explain:

- Why did you select this application?

- How did you identify the test scenarios?

- How did you derive your test cases?

- How did you prioritize testing?

- What defects did you identify?

- How did you determine severity and priority?

- How did you validate API responses?

- What did you learn from your JMeter execution?

- How is your automation framework organized?

- How did you handle test data and cleanup?

- How do your UI and API tests work together?

You should be able to run your automation and explain the results rather than relying only on screenshots.

## **10. COURSE COMPLETION EXPECTATIONS**

Completing classes is an important milestone. However, this final project is where you demonstrate that you can
independently apply the skills you have learned.

By completing this project, you should demonstrate your ability to:

- Think like a QA Engineer.

- Understand application requirements and business workflows.

- Prepare meaningful test plans, scenarios and test cases.

- Execute tests and identify defects.

- Report bugs professionally.

- Test APIs using Postman.

- Evaluate application performance using JMeter.

- Build and maintain UI automation frameworks.

- Automate API requests and validate responses.

- Combine UI and API testing into meaningful workflows.

- Communicate testing results professionally.

## **A FINAL MESSAGE FROM YOUR MENTOR**

Completing the course is only the beginning of your QA journey.

The real objective is not to submit hundreds of test cases or write thousands of lines of automation code. It is to
understand what you are testing, why you are testing it, how to identify risks, and how to provide confidence in
software quality.

Take this project seriously. Treat it as an opportunity to demonstrate the skills and mindset of a professional QA
Engineer.

**Your goal is to show that you are ready to take responsibility for real-world QA tasks.**

Best wishes for your final project and the next step in your QA career! 

