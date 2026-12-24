// CV wording. Personal facts live in profile.json.
// Clients are described by type only. Do not add client names here: this repository is public.
module.exports = {
  en: {
    title: "Software Engineer in Test",
    subtitle: "Test Automation · AI Engineering on Azure",
    present: "Present",
    summary:
      "Software Engineer in Test with more than six years in quality assurance. Builds test automation for web, mobile, API and data systems with Python, Playwright, Selenium and Appium, and runs it in Azure DevOps pipelines. Recent work focuses on systems with little documentation: reading the source code, mapping how jobs flow through it, and turning that into test scenarios and automated tests, increasingly with AI agents. Microsoft Certified: Azure AI Engineer Associate.",
    skills: [
      ["Test automation", "Playwright, Selenium, Appium, Puppeteer, Pytest"],
      ["Testing", "Functional, regression, exploratory, API, performance, ETL and data"],
      ["Tools", "Postman, JMeter, Swagger UI, Git"],
      ["Languages", "Python, TypeScript, JavaScript, C#, Java, SQL"],
      ["Backend", "FastAPI, .NET 8"],
      ["AI", "Azure OpenAI, multi-agent workflows"],
      ["Azure", "Functions, Container Apps, Cosmos DB, Data Factory, Blob Storage, Logic Apps"],
      ["Delivery", "Azure DevOps, CI/CD, Docker, Kubernetes, Agile / Scrum"]
    ],
    jobs: [
      {
        from: "03/2023", to: null, role: "Software Engineer in Test", company: "OZ Digital Consulting",
        points: [
          "Design and maintain test automation frameworks for web and mobile applications.",
          "Global accounting and advisory firm: read the source code to map end-to-end job flows, found gaps in test coverage, then wrote the test scenarios, unit tests and Playwright tests to close them.",
          "Professional services firm: built UI automation in Java, then moved the framework to Playwright and wrote its end-to-end scenarios.",
          "Built a multi-agent workflow that recovers requirements from source code, extracts test scenarios and generates automated tests.",
          "Validate ETL and data pipelines built with Azure Data Factory.",
          "Build CI/CD pipelines in Azure DevOps so tests run on every change.",
          "Led a knowledge-sharing session on moving from single-LLM to agentic solutions."
        ]
      },
      {
        from: "03/2021", to: "02/2023", role: "QA Engineer", company: "OZ Digital Consulting",
        points: [
          "Developed automated test suites in Python with Selenium and Appium for web and mobile applications.",
          "Ran API and performance tests with Postman, Swagger UI and JMeter.",
          "Carried out manual functional, regression and exploratory testing."
        ]
      },
      {
        from: "10/2020", to: "03/2021", role: "Junior QA Engineer", company: "Spartans Innovations",
        points: ["Wrote and executed test cases across several platforms and contributed to automated tests."]
      }
    ],
    project: {
      name: "AI Marketing Bot",
      text: "Lead-generation assistant on Azure OpenAI. Collects leads with Selenium and FastAPI, maps them to a fixed schema and writes them to Cosmos DB on a schedule. Runs in Docker on Azure Container Apps."
    },
    certs: [["2026", "Microsoft Certified: Azure AI Engineer Associate (renewed)"]]
  },

  de: {
    title: "Software Engineer in Test",
    subtitle: "Testautomatisierung · KI-Entwicklung auf Azure",
    present: "heute",
    summary:
      "Software Engineer in Test mit mehr als sechs Jahren Erfahrung in der Qualitätssicherung. Schwerpunkt ist die Testautomatisierung von Web-, Mobile-, API- und Datensystemen mit Python, Playwright, Selenium und Appium, eingebunden in Azure-DevOps-Pipelines. Zuletzt vor allem Arbeit an wenig dokumentierten Systemen: Quellcode analysieren, Jobabläufe nachvollziehen und daraus Testszenarien und automatisierte Tests ableiten, zunehmend mit KI-Agenten.",
    skills: [
      ["Testautomatisierung", "Playwright, Selenium, Appium, Puppeteer, Pytest"],
      ["Testarten", "Funktions-, Regressions-, API- und Performancetests, exploratives Testen, ETL- und Datentests"],
      ["Werkzeuge", "Postman, JMeter, Swagger UI, Git"],
      ["Programmiersprachen", "Python, TypeScript, JavaScript, C#, Java, SQL"],
      ["Backend", "FastAPI, .NET 8"],
      ["KI", "Azure OpenAI, Multi-Agenten-Workflows"],
      ["Azure", "Functions, Container Apps, Cosmos DB, Data Factory, Blob Storage, Logic Apps"],
      ["Bereitstellung", "Azure DevOps, CI/CD, Docker, Kubernetes, Agile / Scrum"]
    ],
    jobs: [
      {
        from: "03/2023", to: null, role: "Software Engineer in Test", company: "OZ Digital Consulting",
        points: [
          "Konzeption und Pflege von Testautomatisierungs-Frameworks für Web- und Mobile-Anwendungen",
          "Internationale Wirtschaftsprüfungs- und Beratungsgesellschaft: Analyse des Quellcodes, Abbildung der Jobabläufe von Anfang bis Ende, Ermittlung von Lücken in der Testabdeckung sowie Erstellung von Testszenarien, Unit-Tests und Playwright-Tests",
          "Beratungsunternehmen: Aufbau der UI-Automatisierung in Java, anschließend Umstellung des Frameworks auf Playwright und Erstellung der End-to-End-Szenarien",
          "Entwicklung eines Multi-Agenten-Workflows, der Anforderungen aus Quellcode ableitet, Testszenarien extrahiert und automatisierte Tests erzeugt",
          "Validierung von ETL- und Datenpipelines in Azure Data Factory",
          "Aufbau von CI/CD-Pipelines in Azure DevOps mit Testausführung bei jeder Änderung",
          "Interne Schulung zum Übergang von einzelnen LLM-Lösungen zu agentenbasierten Lösungen"
        ]
      },
      {
        from: "03/2021", to: "02/2023", role: "QA Engineer", company: "OZ Digital Consulting",
        points: [
          "Entwicklung automatisierter Testsuiten in Python mit Selenium und Appium für Web- und Mobile-Anwendungen",
          "API- und Performancetests mit Postman, Swagger UI und JMeter",
          "Manuelle Funktions- und Regressionstests sowie exploratives Testen"
        ]
      },
      {
        from: "10/2020", to: "03/2021", role: "Junior QA Engineer", company: "Spartans Innovations",
        points: ["Erstellung und Durchführung von Testfällen auf mehreren Plattformen, Mitarbeit an automatisierten Tests"]
      }
    ],
    project: {
      name: "AI Marketing Bot",
      text: "Assistent zur Leadgenerierung auf Basis von Azure OpenAI. Erfasst Leads mit Selenium und FastAPI, überführt sie in ein festes Schema und speichert sie zeitgesteuert in Cosmos DB. Betrieb mit Docker auf Azure Container Apps."
    },
    certs: [["2026", "Microsoft Certified: Azure AI Engineer Associate (erneuert)"]]
  }
};
