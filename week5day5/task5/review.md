<!-- Task 5 (70 min) - Checkpoint 1 Review Preparation -->
<!-- 738. Prepare to answer: 'Walk me through how your generic ApiClient<T> type system works' -->
<!-- 739. Prepare to answer: 'Why did you use a discriminated union for API responses?' -->
<!-- 740. Prepare to answer: 'What does strict: true enable and why does it make codebases safer?' -->
<!-- 741. Write a 30-day growth plan for Phase 2: three specific Node.js topics, three React topics, one -->
<!-- TypeScript topic -->

# Review

## Walk Me Through how your generic ApiClient\<T> Type system works

ApiClient creates a object that sets up base url for each call. It return a object with get, post, put, patch, delete method, It also has function to set up request interceptor, and response interceptor.  
Request Interceptor intercepts the request and next after fetch and response interceptor is called after response is fetched.

## Why did you use a dicriminated union for API Responses?

I used a discriminated union for API responses to eliminate invalid states, enforce type safety, and enable automatic type narrowing.

## What does strict: true enable and why does it make codebases safer?

Sets strict rules for typescript complier, whick helps in catching major logical flaws while editing

## 30 Day Growth Plan


