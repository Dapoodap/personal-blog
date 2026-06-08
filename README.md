# Blog Backend API

This is a NestJS application for a simple blog backend with CRUD functionality, image uploads to Google Cloud Storage, and API key authentication.

## Setup

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Database Migration:**
    Run the following command to apply the database schema to your Neon database.
    ```bash
    npx prisma migrate dev
    ```

3.  **Generate API Key:**
    Run the following command to generate a new API key. The key will be printed to the console. Store it securely.

    **Note:** There is a known issue with the `package.json` file's formatting that may prevent this command from running. If you encounter an error, you may need to manually fix the `scripts` section in `package.json` by ensuring the `format` and `lint` commands have their glob patterns correctly quoted, like so: `"prettier --write "src/**/*.ts" "test/**/*.ts""`.
    ```bash
    npm run seed
    ```

4.  **Start the Application:**
    ```bash
    npm run start:dev
    ```
    The application will be running on `http://localhost:3000`.

## API Endpoints

### Authentication

All `POST`, `PUT`, and `DELETE` requests require an API key to be sent in the `x-api-key` header.

`x-api-key: YOUR_GENERATED_API_KEY`

---

### Posts

#### `GET /posts`

List all blog posts.

**Example:**
```bash
curl http://localhost:3000/posts
```

#### `GET /posts/:id`

Get a single blog post by its `id`.

**Example:**
```bash
curl http://localhost:3000/posts/1
```

#### `POST /posts`

Create a new blog post. This is a `multipart/form-data` request.

**Headers:**
- `x-api-key: YOUR_GENERATED_API_KEY`

**Form Data:**
- `title`: The title of the post.
- `content`: The content of the post.
- `file`: The image file to upload.

**Example:**
```bash
curl -X POST http://localhost:3000/posts 
  -H "x-api-key: YOUR_GENERATED_API_KEY" 
  -F "title=My First Post" 
  -F "content=This is the content of my first post." 
  -F "file=@/path/to/your/image.jpg"
```

#### `PUT /posts/:id`

Update an existing blog post. This is a `multipart/form-data` request.

**Headers:**
- `x-api-key: YOUR_GENERATED_API_KEY`

**Form Data:**
- `title` (optional): The new title.
- `content` (optional): The new content.
- `file` (optional): A new image file to upload.

**Example:**
```bash
curl -X PUT http://localhost:3000/posts/1 
  -H "x-api-key: YOUR_GENERATED_API_KEY" 
  -F "title=My Updated Post Title"
```

#### `DELETE /posts/:id`

Delete a blog post.

**Headers:**
- `x-api-key: YOUR_GENERATED_API_KEY`

**Example:**
```bash
curl -X DELETE http://localhost:3000/posts/1 
  -H "x-api-key: YOUR_GENERATED_API_KEY"
```
