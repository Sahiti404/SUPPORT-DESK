
# SupportDesk API Contract

## 1. Overview

The SupportDesk API allows the React frontend to communicate with the FastAPI backend.

**Base URL:** `http://127.0.0.1:8000`

**Resource:** Tickets

**Data Format:** JSON

## 2. Ticket Data Structure

A ticket contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| id | Integer | Unique ticket identifier |
| title | String | Short title of the issue |
| description | String | Detailed issue description |
| category | String | Type of customer issue |
| priority | String | Ticket priority |
| status | String | Current ticket status |

### Allowed values

- Priority: Low, Medium, High
- Status: Open, In Progress, Resolved

## 3. API Endpoints

### 3.1 Get All Tickets

- Method: GET
- Endpoint: `/tickets`
- Success: 200 OK

Optional query parameters:
- `status`
- `priority`

Example:

`GET /tickets?status=Open&priority=High`

### 3.2 Get Ticket by ID

- Method: GET
- Endpoint: `/tickets/{ticket_id}`
- Success: 200 OK
- Error: 404 Not Found

Example:

`GET /tickets/101`

### 3.3 Create a Ticket

- Method: POST
- Endpoint: `/tickets`
- Success: 201 Created
- Validation Error: 422 Unprocessable Entity

Request body:

```json
{
  "title": "Unable to login",
  "description": "I cannot access my account",
  "category": "Technical",
  "priority": "High"
}
```

The backend generates the ticket ID and sets its initial status to Open.

### 3.4 Update a Ticket

- Method: PATCH
- Endpoint: `/tickets/{ticket_id}`
- Success: 200 OK
- Error: 404 Not Found

Request body example:

```json
{
  "status": "Resolved"
}
```

Only the supplied fields will be updated.

### 3.5 Delete a Ticket

- Method: DELETE
- Endpoint: `/tickets/{ticket_id}`
- Success: 204 No Content
- Error: 404 Not Found

Example:

`DELETE /tickets/101`

## 4. Sample Ticket Response

```json
{
  "id": 101,
  "title": "Unable to login",
  "description": "I cannot access my account",
  "category": "Technical",
  "priority": "High",
  "status": "Open"
}
```

## 5. Common HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Resource deleted |
| 404 | Ticket not found |
| 422 | Validation error |
| 500 | Internal server error |

## 6. Future Enhancements

The API can later be extended to support:

- Customer management
- Ticket comments
- User authentication
- Ticket assignment
- Database integration
