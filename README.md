# Chapter-10

Code example for Chapter 10 of [Bootstrapping Microservices](https://www.bootstrapping-microservices.com/).

The chapter 10 code repository contains the complete working example application: FlixTube. This is what we have been building thoughout the book Bootstrapping Microservices and chapter 10 provides an overview of FlixTube so far, with instructions on how to start, test and deploy it.

You need Docker and Docker-Compose installed to run this.

Boot FlixTube from your terminal like this:

```bash
docker-compose up --build
```

Give it some time to start, wait for the `gateway` service to come online. Then point your browser at http://localhost:4000/

A new microservice called **advertise** has been added in this chapter; you can click the "Advertise" tab in the UI to see example advertisements (Shopee, Lazada, Kaidee) served by the advert service.

[Click here to support my work](https://www.codecapers.com.au/about#support-my-work)
