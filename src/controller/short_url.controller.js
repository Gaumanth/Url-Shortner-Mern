import { createShortUrlWithoutUser} from '../services/short_url.service.js';

export const createShortUrl = async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
     const shortUrl = await createShortUrlWithoutUser(url);
     res.send(process.env.APP_URL + shortUrl);
  } catch (err) {
    next(err); 
  }
}