# Contributing Guidelines

To contribute to this project, follow these steps:

1. **Fork and Clone**
   - Fork the repository on GitHub.
   - Clone your fork locally:
     ```bash
     git clone https://github.com/<your-username>/codesage-test-repo.git
     cd codesage-test-repo
     ```

2. **Create a Branch**
   - Always work on a separate branch:
     ```bash
     git checkout -b feature/<your-feature-name>
     ```

3. **Make Changes**
   - Ensure your changes follow the existing code style and pass any tests.
   - Update the code in `sample.py` or add new files as needed.

4. **Run Tests**
   - Verify that the existing `sample.py` functions still work:
     ```bash
     python -m pytest   # or the appropriate test command
     ```

5. **Commit**
   - Commit your changes with a clear, descriptive message:
     ```bash
     git add .
     git commit -m 'Brief description of the change'
     ```

6. **Push**
   - Push the branch to your fork:
     ```bash
     git push origin feature/<your-feature-name>
     ```

7. **Submit a Pull Request**
   - Open a pull request on GitHub from your branch to the main repository.
   - Include a description of the changes and any relevant context.

8. **Review**
   - The maintainers will review your PR, provide feedback, and merge it once approved.

Thank you for contributing!
