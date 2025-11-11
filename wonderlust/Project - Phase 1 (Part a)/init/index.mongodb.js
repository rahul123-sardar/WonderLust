
const dataList=require("./data.js");

use("wonderlust");


async function insert() {
    db.listings.deleteMany({});
    db.listings.insertMany(dataList.data);
}

insert();


