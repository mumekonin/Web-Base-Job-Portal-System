🌐 Web-Based Job Portal System (Backend)

Backend built with NestJS, TypeORM, and MySQL for a complete job marketplace. Supports three roles: Admin, Employer, Job Seeker.

✨ Key Features

🔑 Authentication & Authorization
 
  - JWT-based login

  - Role-Based Access Control (RBAC) for secure routes

👤 Profile Management

  - Unified profiles for Job Seekers and Employers

  - CV upload integrated for Job Seekers

💼 Job & Application Lifecycle

  - Employers can post, manage, and approve jobs

  - Job Seekers can search jobs and submit applications

  - Track application status and provide feedback

🛠️ Administrative Moderation

  - Admins manage all users, approve employers, and review job postings 

🛡️ Data Integrity & Security

  - DTO-based validation for all incoming requests

  - Password hashing with Bcrypt

  - Optimized relational schema with TypeORM entities for scalability

🏗️ Architecture

Modular NestJS structure

  - Modular NestJS structure: AuthModule, ProfileModule, JobModule, ApplicationModule

  - TypeORM manages database interactions and ensures one-to-one and one-to-many relationships between entities

Supports one-to-one and one-to-many relationships between entities
## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
