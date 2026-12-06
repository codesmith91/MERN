import { Hono } from 'hono'
import { contextStorage } from 'hono/context-storage'

const app = new Hono()

async function authMiddleware(c: any, next: any) {
  //context of this request , request, responce
    if (c.req.header("Authorization")) {
      await next()
    } else {
      return c.text("you dont have access")
    }
}

app.get('/', authMiddleware, async (c) => {
  const body = await c.req.json()

  console.log(body);
  console.log(c.req.header('Authorization'));
  cos
  
  return c.text('Hello Hono!')
})

export default app
