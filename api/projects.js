export default async function handler(req, res) {

  const response = await fetch(
    `https://api.notion.com/v1/databases/${process.env.NOTION_DATABASE_ID}`,
    {
      headers:{
        "Authorization": `Bearer ${process.env.NOTION_TOKEN}`,
        "Notion-Version": "2025-09-03"
      }
    }
  );


  const data = await response.json();


  res.status(200).json(data);

}
