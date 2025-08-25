import express from 'express';
import userSchema from "./src/models/shorturl.model.js"
import { config } from '@dotenvx/dotenvx';
import connectDB from './src/config/mongo.config.js';

import shortUrlRoute from './src/routes/short_url.route.js'

config({ path: './.env' });

console.log('MONGO_URL:', process.env.MONGO_URL);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/create',shortUrlRoute);

app.get('/', (req, res) => {
  res.send('Url Shortner');
});


app.get("/:id",async(req,res)=>{
    const {id} = req.params;
    const url = await userSchema.findOne({short_url:id})
     res.redirect(url?.full_url);
})


app.use((err, req, res, next) => {
  console.error('Express error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(3000, async () => {
  try {
    await connectDB();
    console.log('App is up and running...');
  } catch (err) {
    console.error('Failed to start app:', err);
    process.exit(1);
  }
});