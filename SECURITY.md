# Security policy

Open Source Juba takes the safety of its visitors and contributors seriously. Thank you for reporting problems responsibly.

## Supported versions

Only the latest version on the default branch is supported. Fixes are not backported to older versions or forks.

## Reporting a vulnerability

**Please do not report a vulnerability in a public issue, pull request or chat.**

Report it privately through GitHub:

1. Open the [private report form](https://github.com/Dhie-boop/osj-website/security/advisories/new). You can also reach it from the repository's **Security** tab.
2. Describe the problem and submit the report. Only you and the maintainers can see it.

Please include:

- what the vulnerability is and what someone could do with it
- the page, file or component affected
- steps to reproduce it, with a proof of concept if you have one
- your browser and version, if relevant
- a suggested fix, if you have one

## What to expect

The project is maintained by volunteers. We will:

- confirm that we have received your report as soon as we can
- investigate it and tell you what we find
- agree with you when to make the details public, once a fix is available
- credit you in the advisory, unless you prefer to stay anonymous

## Scope

Examples of what we want to hear about:

- cross-site scripting or other ways to inject content into the site
- exposure of personal details entered in the membership form
- secrets committed to the repository
- a vulnerable dependency that affects the published site

Please report these elsewhere:

- vulnerabilities in third-party software that do not affect this site: tell that project's maintainers
- ordinary bugs with no security impact: [open an issue](https://github.com/Dhie-boop/osj-website/issues/new)

The terminal on the landing page is a simulation that runs in the visitor's own browser. Unexpected output there is a bug, but running code or injecting content through it is a security problem.

## Testing safely

When you look for vulnerabilities, test on a local copy of the site. Do not access other people's data, disrupt the service, or use social engineering or spam.
