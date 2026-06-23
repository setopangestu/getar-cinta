const turso = {
    async execute(sql, params = []) {
      try {
        // Format params untuk Turso HTTP API
        const args = params.map(p => ({
          type: "text",
          value: String(p)
        }));
  
        const response = await fetch(`${process.env.TURSO_DATABASE_URL}/v2/pipeline`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${process.env.TURSO_AUTH_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            requests: [
              {
                type: "execute",
                stmt: {
                  sql: sql,
                  args: args
                }
              }
            ]
          }),
        });
  
        const result = await response.json();
        
        if (result.results && result.results[0] && result.results[0].response) {
          const rows = result.results[0].response.result?.rows || [];
          return {
            rows: rows.map(row => {
              const obj = {};
              const cols = result.results[0].response.result.cols || [];
              cols.forEach((col, i) => {
                obj[col.name] = row[i];
              });
              return obj;
            })
          };
        }
        
        return { rows: [] };
      } catch (error) {
        console.error("Turso error:", error);
        return { rows: [] };
      }
    }
  };
  
  export default turso;