const { db } = require("../Service/firebase");

const getAllBooks = async (req, res) => {
    const books = await db.collection("Book").get();

    const data = books.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));

    res.json(data);
};

module.exports = {
    getAllBooks
};
