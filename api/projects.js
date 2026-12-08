export default async function handler(req, res) {

  try {

    const response = await fetch(
      `https://api.notion.com/v1/data_sources/${process.env.NOTION_DATABASE_ID}/query`,
      {
        method: "POST",

        headers: {
          "Authorization": `Bearer ${process.env.NOTION_TOKEN}`,
          "Notion-Version": "2025-09-03",
          "Content-Type": "application/json"
        }
      }
    );


    const data = await response.json();


    if (!response.ok) {

      return res.status(response.status).json({
        error: data
      });

    }


    res.status(200).json({

      count: data.results.length

    });


  } catch(error) {

    res.status(500).json({

      error: error.message

    });

  }

}
