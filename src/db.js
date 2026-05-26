const sql = require('mssql');

function getDbConfig() {
  const { DB_USER, DB_PASSWORD, DB_SERVER, DB_NAME, DB_ENCRYPT } = process.env;
  if (!DB_SERVER || !DB_NAME || !DB_USER || !DB_PASSWORD) {
    throw new Error('Missing database environment variables. Copy .env.example to .env and fill in DB_SERVER, DB_NAME, DB_USER, DB_PASSWORD.');
  }

  return {
    user: DB_USER,
    password: DB_PASSWORD,
    server: DB_SERVER,
    database: DB_NAME,
    options: {
      encrypt: DB_ENCRYPT === 'true',
      trustServerCertificate: DB_ENCRYPT !== 'true'
    },
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000
    }
  };
}

let pool;
let poolConnect;

function getPool() {
  if (!pool) {
    const config = getDbConfig();
    pool = new sql.ConnectionPool(config);
    poolConnect = pool.connect().catch((err) => {
      console.error('SQL connection failed:', err.message || err);
      throw err;
    });
    pool.on('error', (err) => {
      console.error('SQL pool error', err);
    });
  }
  return { pool, poolConnect };
}

async function query(sqlText, params = []) {
  const { poolConnect, pool } = getPool();
  await poolConnect;
  const request = pool.request();
  params.forEach((param) => {
    request.input(param.name, param.type, param.value);
  });
  return request.query(sqlText);
}

module.exports = {
  query,
  sql,
  getPool
};
