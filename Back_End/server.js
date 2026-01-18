import express from 'express';
import cors from "cors";
import multer from 'multer';
import mongoose from 'mongoose';
import ImgModel from './models/img_model.js';
import CardModel from './models/card_model.js';
import connection from './db_utils.js';


const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));


const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

mongoose.connect("mongodb://localhost:27017/swapmarket_db")

app.get('/', (req, res) => {
    res.send("hello");
});


app.post('/login', (req, res) => {
    const { user_name, password } = req.body;
    const query = 'SELECT * FROM users WHERE user_name = ? AND password = ?';

    connection.query(query, [user_name, password], (err, results) => {
        if (err) {
            console.error('Error during query:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length > 0) {
            const user = results[0];
            res.status(200).json({
                id: user.id,
                name: user.name,
                age: user.age,
                gender: user.gender,
                user_name: user.user_name,
                phone: user.phone,
                address: `${user.landmark} ${user.city} ${user.state} ${user.country}`,
                profile_image: `data:image/png;base64,${user.profile_image.toString('base64')}`
            });

        } else {
            res.status(401).json({ message: 'Invalid username or password' });
        }
    });
});


app.post('/signUp', upload.single('profile_image'), (req, res) => {
    const { name, gender, age, user_name, phone, password, country, state, city, landmark, pincode } = req.body;

    const query1 = "SELECT user_name FROM users WHERE user_name = ? LIMIT 1";
    connection.query(query1, [user_name], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length > 0) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        const profile_image = req.file.buffer;
        const query2 = "INSERT INTO users (name, gender, age, user_name, password, profile_image, phone, country, state, city, pincode, landmark) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

        connection.query(query2, [name, gender, age, user_name, password, profile_image, phone, country, state, city, pincode, landmark], (err, results) => {
            if (err) {
                console.error('Error inserting user:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }
            const id = results.insertId
            res.status(201).json({
                id,
                name,
                age,
                gender,
                user_name,
                profile_image: `data:image/png;base64,${profile_image.toString('base64')}`,
                phone,
                address: `${landmark} ${city} ${state} ${country}`
            });
        });
    });
});


app.post('/addItem/:user_id', upload.array('img_list'), async (req, res) => {
    const user_id = req.params.user_id;
    const data = req.body;
    const item_img = req.files;

    try {
        const buffer_array = item_img.map((img) => img.buffer);
        let new_imgs = new ImgModel({ img_buffer: buffer_array });
        let imgs = await new_imgs.save();
        let imgs_id = imgs._id.toString();

        const query = "INSERT INTO items (title, descri, buy_date, user_id, imgs_list, price, views) VALUES (?, ?, ?, ?, ?, ?, 0)";

        connection.query(query, [data.title, data.descri, data.buy_date, user_id, imgs_id, data.price], async (err, results) => {
            if (err) {
                console.log(err)
                return res.status(500).send("Error adding item to database");
            }
            const item_id = results.insertId;
            try {
                const updatedImg = await ImgModel.findOneAndUpdate(
                    { _id: imgs._id },
                    { item_id: item_id },
                    { new: true }
                );
            } catch (error) {
                console.log('Error updating ImgModel:', error);
                res.status(500).send('Error updating image model');
            }
            res.status(201).json({ item_id })
        });

    } catch (error) {
        console.error('Error in addItem route:', error);
        res.status(500).send("An error occurred while adding the item.");
    }
});



app.get('/getItems', async (req, res) => {
    try {
        const query = "SELECT * FROM items ORDER BY items.views LIMIT 30";

        connection.query(query, async (err, results) => {
            if (err) {
                return res.status(500).json({ "message": err });
            }

            const img_list = await Promise.all(results.map(async (item) => {
                let img = await ImgModel.findOne({ _id: item.imgs_list });
                return img ? img.img_buffer[0] : null;
            }));

            for (let i = 0; i < results.length; i++) {
                if (img_list[i]) {
                    results[i]['img_src'] = `data:image/png;base64,${img_list[i].toString('base64')}`;
                }
            }
            res.status(200).json({ item_detail: results });
        });

    } catch (error) {
        res.status(500).json({ "message": "internal server error" });
    }
});


app.get('/getItemByItemId/:_id', async (req, res) => {
    try {
        let _id = req.params._id;
        const query = "select * from items where items.id = ?"

        connection.query(query, [_id], async (err, results) => {
            if (err) {
                return res.status(500).json({ "message": "internal server error" });
            }

            let imgs = await ImgModel.findById(results[0].imgs_list);

            if (!imgs) {
                return res.status(404).json({ "message": "Image not found" });
            }

            let imgs_src = imgs.img_buffer.map((img) => {
                return `data:image/png;base64,${img.toString('base64')}`;
            });

            results[0]['img_srcs'] = imgs_src
            res.status(200).json({ "item": results });
        })

    } catch (error) {
        res.status(500).json({ "message": "internal server error" });
    }
});


app.get("/userDetail/:userId", (req, res) => {
    const userId = req.params.userId
    const query = "SELECT * FROM users WHERE users.id = ?"
    connection.query(query, [userId], (err, results) => {
        if (err) {
            return res.status(500).json(err)
        }
        res.status(200).json({
            id: results[0].id,
            name: results[0].name,
            age: results[0].age,
            gender: results[0].gender,
            phone: results[0].phone,
            user_name: results[0].user_name,
            profile_image: `data:image/png;base64,${results[0].profile_image.toString('base64')}`,
            address: `${results[0].country} ${results[0].state} ${results[0].city} ${results[0].landmark}`
        })
    })
});


app.get("/addToCard/:userId/:itemId", async (req, res) => {
    try {
        const user_id = req.params.userId;
        const item_id = req.params.itemId;

        let card = await CardModel.findOne({ user_id });

        if (card) {
            if (!card.item_ids.includes(item_id)) {
                card.item_ids.push(item_id);
                await card.save();
            }
        } else {
            card = new CardModel({ user_id, item_ids: [item_id] });
            await card.save();
        }

        res.status(200).json({ message: "Item added to card successfully." });
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error", error });
    }
});

app.get("/getCardItem/:userId", async (req, res) => {
    try {
        const userId = req.params.userId;

        const cardData = await CardModel.findOne({ user_id: userId });

        if (!cardData || !cardData.item_ids || cardData.item_ids.length === 0) {
            return res.status(404).json({ message: "No items found for this user" });
        }

        const item_ids = cardData.item_ids;
        const query = "SELECT * FROM items WHERE items.id IN (?)";
        connection.query(query, [item_ids], async (err, results) => {
            if (err) {
                return res.status(500).json({ message: "Internal server error", err });
            }

            const img_list = await Promise.all(results.map(async (item) => {
                let img = await ImgModel.findOne({ _id: item.imgs_list });
                return img ? img.img_buffer[0] : null;
            }));

            for (let i = 0; i < results.length; i++) {
                if (img_list[i]) {
                    results[i]['img_src'] = `data:image/png;base64,${img_list[i].toString('base64')}`;
                }
            }
            return res.status(200).json(results);

        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error", err });
    }
});


app.get("/search/:startWith", (req, res) => {
    const startWith = req.params.startWith + '%';
    const inbetween = '%' + startWith
    const query = "SELECT items.title FROM items WHERE items.title LIKE ? || items.descri LIKE ?";

    try {
        connection.query(query, [startWith, inbetween], (err, results) => {
            if (err) {
                return res.status(500).json({ "message": err });
            }
            res.send(results);
        });
    } catch (error) {
        res.status(500).json({ "message": error });
    }
});

app.get("/search", (req, res) => {
    const filter = req.query.query;
    const startWith = filter + '%';
    const inbetween = '%' + filter + '%';
    const query = "SELECT * FROM items WHERE items.title LIKE ? OR items.descri LIKE ?";

    connection.query(query, [startWith, inbetween], async (err, results) => {
        if (err) {
            return res.status(500).json({ message: "internal server error" });
        } else {
            try {
                const img_list = await Promise.all(results.map(async (item) => {
                    const img = await ImgModel.findOne({ _id: item.imgs_list });
                    return img ? img.img_buffer[0] : null;
                }));

                results.forEach((result, index) => {
                    if (img_list[index]) {
                        result['img_src'] = `data:image/png;base64,${img_list[index].toString('base64')}`;
                    }
                });

                return res.status(200).json(results);
            } catch (error) {
                console.error("Error fetching images: ", error);
                return res.status(500).json({ message: "Error fetching images" });
            }
        }
    });
});


app.get("/getSwapItem/:user_id/:item_id", (req, res) => {
    const user_id = req.params.user_id;
    const item_id = req.params.item_id;
    let currItem = {};

    const query = "SELECT * FROM items WHERE items.id = ? LIMIT 1";
    connection.query(query, [item_id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "Item not found" });
        }


        currItem = results[0];
        let lowerlimit = currItem.price - currItem.price / 10;
        let upperlimit = currItem.price + currItem.price / 10;

        let query1 = "";

        if (currItem.user_id == user_id) {
            query1 = "SELECT * FROM items AS i LEFT JOIN requests AS r ON r.req_on = i.id AND r.req_from = ? WHERE i.price >= ? AND i.price <= ? AND i.user_id != ?";
        } else {
            query1 = "SELECT * FROM items AS i LEFT JOIN requests AS r ON r.req_from = i.id AND r.req_on = ? WHERE i.price >= ? AND i.price <= ? AND i.user_id = ?";
        }
        
        connection.query(query1, [item_id, lowerlimit, upperlimit,user_id], async (err, results) => {
            if (err) {
                console.log(err)
                return res.status(500).json({ message: "Internal server error" });
            }

            try {
                const img_list = await Promise.all(results.map(async (item) => {
                    const img = await ImgModel.findOne({ _id: item.imgs_list });
                    return img ? img.img_buffer[0] : null;
                }));

                results.forEach((result, index) => {
                    if (img_list[index]) {
                        result['img_src'] = `data:image/png;base64,${img_list[index].toString('base64')}`;
                    }
                });
                return res.status(200).json(results);

            } catch (imageErr) {
                console.error(imageErr);
                return res.status(500).json({ message: "Error fetching images" });
            }
        });
    });
});


app.get("/send/request/:user_id/:req_from/:req_on", (req, res) => {
    const { user_id, req_from, req_on } = req.params;

    const query = "INSERT INTO requests (req_by, req_on, req_from, accepted,is_seen) VALUES (?, ?, ?, ?, ?)";

    const queryParams = [user_id, req_on, req_from, false, false];

    connection.query(query, queryParams, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Internal server error" });
        }

        res.status(200).json({ message: "Request sent successfully" });
    });
});


app.delete("/delete/cardItem/:itemId/:userId", async (req, res) => {
    const { itemId, userId } = req.params
    try {
        const card = await CardModel.findOne({ user_id: userId })
        if (card) {
            card.item_ids = card.item_ids.filter((id) => id != itemId)
            card.save()
            return res.status(200).send("item deleted")
        } else {
            return res.status(404).send("card not found")
        }
    } catch (err) {
        console.log(err)
        res.status(500).send(err)
    }

})

app.get("/getAllItem/:user_id", (req, res) => {
    const { user_id } = req.params
    const query = 'SELECT title, descri, price, imgs_list FROM items WHERE user_id = ?'
    connection.query(query, [user_id], async (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }

        const img_list = await Promise.all(results.map(async (item) => {
            const img = await ImgModel.findOne({ _id: item.imgs_list });
            return img ? img.img_buffer[0] : null;
        }));

        results.forEach((result, index) => {
            if (img_list[index]) {
                result['img_src'] = `data:image/png;base64,${img_list[index].toString('base64')}`;
            }
        });

        return res.status(200).send(results)
    })
})

app.get("/getAllRequest/:user_id", (req, res) => {
    const { user_id } = req.params
    const query = "SELECT u.name AS req_by, i.title AS req_on, r.accepted FROM requests AS r JOIN users AS u ON u.id = r.req_by JOIN items AS i ON r.req_on = i.id WHERE i.user_id = ? OR r.req_by = ? and r.is_seen = 0;"

    connection.query(query, [user_id, user_id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
        res.status(200).send(results)
    })
})

app.delete("/delete/request/:req_from/:req_on",(req,res)=>{
    const {req_from,req_on} = req.params
    const query = 'delete from requests where req_from = ? and req_on = ?'
    connection.query(query,[req_from,req_on],(err,results)=>{
        if (err) {
            return res.status(500).json({ message: "Internal server error" });e
        }
        return res.status(200).send("request deleted successfuly")
    })
    
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});