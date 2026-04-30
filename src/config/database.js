const mongoose = require('mongoose');
const connectDB = async () => {
    await mongoose.connect(`mongodb+srv://himanshudhiman:VO5Af73KotjOckbp@projectnode.n9bvxpq.mongodb.net/devMeetUp`);

}
// connectDB().then(() => {
//     console.log("Database Connected Sucessfully");
// }).catch((err) => {
//     console.error("Database Connection Unsucess")
// });

module.exports = connectDB;