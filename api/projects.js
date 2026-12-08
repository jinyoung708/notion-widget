export default async function handler(req, res) {


  // CORS 설정
  res.setHeader(
    "Access-Control-Allow-Origin",
    "*"
  );


  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS"
  );


  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );



  // OPTIONS 요청 처리

  if(req.method === "OPTIONS"){

    return res.status(200).end();

  }



  try {


    const response = await fetch(

      `https://api.notion.com/v1/databases/${process.env.NOTION_DATABASE_ID}/query`,

      {

        method:"POST",

        headers:{

          "Authorization":
          `Bearer ${process.env.NOTION_TOKEN}`,

          "Notion-Version":
          "2022-06-28",

          "Content-Type":
          "application/json"

        }

      }

    );



    const data =
    await response.json();



    if(!response.ok){


      return res.status(response.status)
      .json({

        error:data

      });


    }



    return res.status(200)
    .json({

      count:
      data.results.length

    });



  } catch(error){


    return res.status(500)
    .json({

      error:
      error.message

    });


  }


}
