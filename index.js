// console.log("hello ")

const express = require('express')
const app = express()
const dotenv = require('dotenv')

dotenv.config() // ✅ Initialize dotenv
app.get('/', (req, res) => {
    res.send("Hello World")
})

const obj = {
    
  "login": "RajaBijoriya",
  "id": 164301674,
  "node_id": "U_kgDOCcsLag",
  "avatar_url": "https://avatars.githubusercontent.com/u/164301674?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/RajaBijoriya",
  "html_url": "https://github.com/RajaBijoriya",
  "followers_url": "https://api.github.com/users/RajaBijoriya/followers",
  "following_url": "https://api.github.com/users/RajaBijoriya/following{/other_user}",
  "gists_url": "https://api.github.com/users/RajaBijoriya/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/RajaBijoriya/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/RajaBijoriya/subscriptions",
  "organizations_url": "https://api.github.com/users/RajaBijoriya/orgs",
  "repos_url": "https://api.github.com/users/RajaBijoriya/repos",
  "events_url": "https://api.github.com/users/RajaBijoriya/events{/privacy}",
  "received_events_url": "https://api.github.com/users/RajaBijoriya/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Raja Bijoriya",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 49,
  "public_gists": 0,
  "followers": 3,
  "following": 4,
  "created_at": "2024-03-21T05:10:25Z",
  "updated_at": "2025-09-03T15:25:36Z"

}

app.get('/hello', (req, res) => {
    res.send('<h1>Hello World kese he app</h1>')
})

app.get('/github', (req, res) => {
    res.json(obj)
})
app.listen(process.env.PORT, () => {
    console.log(`Post is running on ${process.env.PORT}`)
})