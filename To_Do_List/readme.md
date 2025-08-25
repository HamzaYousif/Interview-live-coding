# Todo List Frontend Application

A modern, responsive React todo application that interacts with Django REST API backend.

## 🎯 Objective

Build a simple Todo List application frontend that interacts with provided backend APIs.

## ✨ Features

### Dashboard Counters

- ✅ Show Total, Active, and Completed todos
- ✅ Real-time statistics with visual indicators
- ✅ Color-coded status cards

### Todo Management

- ✅ **Add new todo** - Input field with submit button
- ✅ **View list of todos** - Clean, organized display
- ✅ **Toggle completion** - Checkbox to mark complete/incomplete
- ✅ **Delete todo** - Confirmation popup before deletion

### Filters

- ✅ **Server-side filtering** - All, Active, Completed
- ✅ **Real-time updates** - Filter refreshes after actions
- ✅ **Smooth transitions** - Instant filter switching
- ✅ **Optimized performance** - Only fetches filtered data

## 🛠️ Tech Stack

- **React** - Frontend framework with hooks
- **Django REST API** - Standalone backend provided as docker image

## 🔧 Configuration

### API Endpoints

The app connects to Django REST API. Make sure your backend is running on:

```
http://localhost:8000
```

### API Endpoints Used

- `GET /tasks/` - Fetch all todos
- `GET /tasks/?filter=active` - Fetch active todos only
- `GET /tasks/?filter=completed` - Fetch completed todos only
- `POST /tasks/` - Create new todo
- `PUT /tasks/{id}/` - Update todo
- `DELETE /tasks/{id}/` - Delete todo
- `GET /swagger/` - API documentation

### Data Structure

```json
{
  "todos": [
    {
      "id": 11,
      "title": "meeting",
      "completed": false,
      "created_at": "2025-08-25T09:19:55.810800Z"
    }
  ],
  "filter_type": "all",
  "total_count": 7,
  "active_count": 3,
  "completed_count": 4
}
```

## 🎨 Design Features

### Color Scheme

- **Primary**: #6C63FF (Figma design color)
- **Success**: #10B981 (Green for completed)
- **Warning**: #F59E0B (Orange for active)
- **Background**: #F9FAFB (Light gray)

### Layout Structure

- **Header**: App title and tagline
- **Statistics Cards**: Total, Active, Completed counts
- **Add Todo Form**: Input field with submit button
- **Filter Tabs**: All, Active, Completed filters
- **Todo List**: Individual todo items with actions

## 📱 Usage

### Adding a Todo

1. Type your todo in the input field
2. Click "Add Todo" button
3. Todo appears in the list immediately

### Managing Todos

- **Complete**: Click the checkbox (optimistic update)
- **Delete**: Click the trash icon (confirmation required)
- **Filter**: Use the filter tabs to view different categories
- **Real-time filtering**: Server-side filtering with instant updates

### Statistics

Real-time counters show:

- **Total**: All todos
- **Active**: Incomplete todos
- **Completed**: Finished todos

## 🚀 Key Features

### Optimistic Updates

- **Instant UI feedback** - Changes appear immediately
- **Background API calls** - Updates happen in background
- **Error recovery** - Reverts changes if API fails

### Error Handling

- **Loading states** - Shows spinner during API calls
- **Error messages** - Displays user-friendly error messages
- **Graceful degradation** - App continues working on errors

### User Experience

- **Confirmation dialogs** - Prevents accidental deletions
- **Smooth animations** - 200ms transitions throughout
- **Responsive design** - Works on all devices
- **Accessibility** - Keyboard navigation and screen reader support

## 🔍 API Integration

### Backend Requirements

- **Standalone Django REST API** running on port 8000
- CORS configured to allow localhost:3000
- Endpoints: `/tasks/`
- **API Documentation**: Available at `http://localhost:8000/swagger/`

### Backend Testing Results ✅

All API endpoints have been tested and verified:

#### **GET /tasks/** - List all todos

```bash
curl -s http://localhost:8000/tasks/ | jq
```

**Response**: Returns todos array with statistics

```json
{
  "todos": [...],
  "total_count": 7,
  "active_count": 3,
  "completed_count": 4
}
```

#### **GET /tasks/?filter=active** - List active todos only

```bash
curl -s "http://localhost:8000/tasks/?filter=active" | jq
```

**Response**: Returns only active todos

```json
{
  "todos": [...],
  "filter_type": "active",
  "total_count": 7,
  "active_count": 3,
  "completed_count": 4
}
```

#### **GET /tasks/?filter=completed** - List completed todos only

```bash
curl -s "http://localhost:8000/tasks/?filter=completed" | jq
```

**Response**: Returns only completed todos

```json
{
  "todos": [...],
  "filter_type": "completed",
  "total_count": 7,
  "active_count": 3,
  "completed_count": 4
}
```

#### **POST /tasks/** - Create new todo

```bash
curl -X POST http://localhost:8000/tasks/ \
  -H "Content-Type: application/json" \
  -d '{"title": "New todo"}'
```

**Response**: Returns created todo with ID and timestamp

#### **PUT /tasks/{id}/** - Update todo

```bash
curl -X PUT http://localhost:8000/tasks/1/ \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Response**: Returns updated todo data

#### **DELETE /tasks/{id}/** - Delete todo

```bash
curl -X DELETE http://localhost:8000/tasks/1/
```

**Response**: 204 No Content (success)

#### **CORS Configuration** ✅

- Headers: `access-control-allow-origin: http://localhost:3000`
- Credentials: `access-control-allow-credentials: true`

#### **API Documentation** ✅

- **Swagger UI**: Available at `http://localhost:8000/swagger/`
- **Interactive API testing** - Test endpoints directly in browser
- **Complete API documentation** - All endpoints and schemas

### Error Handling

- Network errors display user-friendly messages
- Failed operations revert optimistic updates
- Loading states prevent multiple requests
