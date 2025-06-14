To Test 
- pull the code from gitlab git clone <https://gitlab.kopsengineering.com/ksoft/frontend.git>
- git checkoit to the branch  1-setup-angular-frontend
- Launch docker desktop 
- Build the image with the command: docker build -t helloworldapp
- Run the contianer, with the command: docker run -d -p 4000:4000 my-app
- Open a browser, enter the url: http://localhost:4000/helloworld
- You should see "hello world" message  on the browse
