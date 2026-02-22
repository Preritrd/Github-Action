import express from "express"

const app = express();
const PORT = process.env.PORT ?? 3000

app.get('/', (req, res, next) => {
    return res.json({ msg: "Hello from the server" })
})

app.listen(PORT,"0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
})