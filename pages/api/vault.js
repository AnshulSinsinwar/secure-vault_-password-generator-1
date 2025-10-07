import clientPromise from '../../lib/mongodb';

const DB_NAME = 'secure_vault';
const COLLECTION_NAME = 'vaults';

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);

    if (req.method === 'GET') {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      }
      const vault = await collection.findOne({ _id: email });
      res.status(200).json({ encryptedData: vault ? vault.data : null });
    } else if (req.method === 'POST') {
      const { email, encryptedData } = req.body;
      if (!email || typeof encryptedData !== 'string') {
        return res.status(400).json({ message: 'Email and encryptedData are required' });
      }
      
      await collection.updateOne(
        { _id: email },
        { $set: { data: encryptedData } },
        { upsert: true }
      );
      
      res.status(200).json({ message: 'Vault updated successfully' });
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}