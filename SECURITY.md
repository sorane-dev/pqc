# Security Policy

## Supported Versions

This repository powers the live PQC static site built from `main`.

## Reporting a Vulnerability

**Do not open public GitHub issues for suspected security vulnerabilities.**

Report vulnerabilities privately via:

- **GitHub Security Advisories (preferred):** <https://github.com/sorane-dev/pqc/security/advisories/new>
- **Direct contact:** `security@sorane.dev` (and `/.well-known/security.txt`)

Please include affected URL, reproduction steps, and expected boundary (Strict-CSP, HSTS `preload`, SHA-384 SRI, or zero-tracker privacy).

## Response & Disclosure Timeline

- Acknowledgement target: **3 business days**.
- Actively exploited vulnerabilities follow the Sorane EU CRA workflow (**24h** early warning / **72h** notification / **14d** final report) with CSAF 2.0 / OpenVEX publication.

## Supply Chain & Verification

Deployments omit external analytics JS, enforce Strict-CSP with SHA-384 SRI, pin GitHub Actions by SHA, and use SLSA Build L3 static site provenance.
