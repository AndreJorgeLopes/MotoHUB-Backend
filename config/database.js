module.exports = {
    dialect: 'postgres',
    host: 'localhost',
    username: 'master',
    password: process.env.DB_PASSWORD,
    database: 'papDB',
    logging: false,
    define: {
        underscored: true
    }

}