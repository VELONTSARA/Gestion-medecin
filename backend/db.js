const { types } = require('pg');
const NUMERIC_OID = 1700;
types.setTypeParser(NUMERIC_OID, (val) => parseFloat(val));
const Pool = require('pg').Pool;

const pool = new Pool(
    {
        host: 'localhost',
        user: 'postgres',
        password: 'BLANDIN4',
        port: 5432,
        database: 'bd_medecin_nodejs'
    }
);

module.exports = pool;