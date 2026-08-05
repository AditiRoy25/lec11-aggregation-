const employees = require('../models/Employee');


class EmployeeController{

 async eq(req,res,next) {
    try {
        
const data = await employees.aggregate([ {$match:{ gender: 'female'}} ])
return res.status(200).json({
    data:data
})
    } catch (error) {
        next
}}

    async createEmployee   (req, res)   {

    try {

        const employee = await Employee.create(req.body);

        res.status(201).json({
            success: true,
            employee
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

async getEmployees   (req, res)   {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const search = req.query.search || '';

        const employees = await Employee.aggregate([

            {
                $match: {
                    firstName: {
                        $regex: search,
                        $options: 'i'
                    }
                }
            },

            {
                $sort: {
                    salary: -1
                }
            },

            {
                $skip: skip
            },

            {
                $limit: limit
            }

        ]);

        res.status(200).json({
            success: true,
            count: employees.length,
            employees
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

}


module.exports=new EmployeeController()










// const inventory = require("../models/Product");

// class ProductController {

// async eq(req,res,next) {
//     try {
        
// const data = await inventory.find({"name": { $eq: "shirt"}})
// return res.status(200).json({
//     data:data
// })
//     } catch (error) {
//         next
// }}


// async gt(req,res,next) {
//     try {
        
// const data = await inventory.find({"quantity": { $gt: 5000}})
//     } catch (error) {
//         next
// }}


// async lt(req,res,next) {
//     try {
        
// const data = await inventory.find({"quantity": { $lt: 5000}})
//     } catch (error) {
//         next
// }}


// async gte(req,res,next) {
//     try {
        
// const data = await inventory.find({"quantity": { $gte: 5000}})
//     } catch (error) {
//         next
// }}


// async nin(req,res,next) {
//     try {
        
// const data = await inventory.find({"quantity": { $nin: 12000}})
//     } catch (error) {
//         next
// }}


// async lte(req,res,next) {
//     try {
        
// const data = await inventory.find({"_id": { $lte:1000}})

//     } catch (error) {
//         next
// }}



// // async eq(req,res,next) {
// //     try {
        
// // const data = await inventory.find({"_id": { $eq: "6a15cbdc44f7e5ab400c7f72"}})

// //     } catch (error) {
// //         next
// // }}





//   // CREATE PRODUCT

// // async createProduct(req, res ,next) {
// //     try {


// //         console.log("BODY:", req.body)

// //       const product = await Product.create(req.body);

// //       res.status(201).json({
// //         success: true,

// //         message: "Product created successfully",

// //         data: product,
// //       });
// //     } catch (error) {
// //       // res.status(500).json({

// //       //     success: false,

// //       //     message: error.message
// //       // });

// //       next(error);
// //     } 

// //   }


// //  create() এ সাধারণত MongoDB operators কম ব্যবহার হয়, কারণ এটা নতুন document insert করে।
// // তবে operator style use করতে চাইলে $set operator দিয়ে findOneAndUpdate() + upsert ব্যবহার করা যায়।

//   async createProduct(req, res, next) {



//     try {

//         console.log("BODY:", req.body);

//         const product = await inventory.findOneAndUpdate(

//             {
//                 name: req.body.name
//             },

//             {
//                 $set: {
//                     _id:req.body._id,
//                     name: req.body.name,
//                     category: req.body.category,
//                     price: req.body.price,
//                     quantity: req.body.quantity
//                 }
//             },

//             {
//                 new: true,
//                 upsert: true
//             }
//         );

//         res.status(201).json({
//             success: true,
//             message: "Product created successfully",
//             data: product
//         });

//     } catch (error) {

//         next(error);
//     }
// }

//   // GET ALL PRODUCTS


// // async getProducts(req, res,next) {
// //     try {
// //       const products = await Product.find();

// //       res.status(200).json({
// //         success: true,

// //         count: products.length,

// //         data: products,
// //       });
// //     } catch (error) {
// //       // res.status(500).json({

// //       //     success: false,

// //       //     message: error.message
// //       // });

// //       next(error);
// //     }
// //   }





//   async getProducts(req, res,next) {
//     try {
//       let queryObj = {};

//         // SEARCH
//         if (req.query.search) {
//             queryObj.name = {
//                 $regex: req.query.search,
//                 $options: 'i'
//             };
//         }

//         // CATEGORY
//         if (req.query.category) {
//             queryObj.category = req.query.category;
//         }

//         // PRICE FILTER
//         if (req.query.minPrice || req.query.maxPrice) {

//             queryObj.price = {};

//             if (req.query.minPrice) {
//                 queryObj.price.$gte = Number(req.query.minPrice);
//             }

//             if (req.query.maxPrice) {
//                 queryObj.price.$lte = Number(req.query.maxPrice);
//             }
//         }

//         // quantity
//         if (req.query.inquantity === 'true') {
//             queryObj.quantity = { $gt: 0 };
//         }

//         // PAGINATION
//         const page = Number(req.query.page) || 1;
//         const limit = Number(req.query.limit) || 5;

//         const skip = (page - 1) * limit;

//         // SORTING
//         let sortOption = {};

//         if (req.query.sort === 'low') {
//             sortOption.price = 1;
//         }

//         if (req.query.sort === 'high') {
//             sortOption.price = -1;
//         }

//         const products = await inventory.find(queryObj)
//             .sort(sortOption)
//             .skip(skip)
//             .limit(limit);

//         res.status(200).json({
//             success: true,
//             total: products.length,
//             products
//         });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   }

//   // GET SINGLE PRODUCT


// // async getSingleProduct(req, res,next) {
// //     try {
// //       const product = await Product.findById(req.params.id);

// //       if (!product) {
// //         return res.status(404).json({
// //           success: false,

// //           message: "Product not found",
// //         });
// //       }

// //       res.status(200).json({
// //         success: true,

// //         data: product,
// //       });
// //     } catch (error) {
// //       // res.status(500).json({

// //       //     success: false,

// //       //     message: error.message
// //       // });

// //       next(error);
// //     }
// //   } 




// // তুমি এখানে findById() ব্যবহার করেছো।
// // এখন যদি MongoDB operator ব্যবহার করে same কাজ করতে চাও তাহলে $eq operator ব্যবহার করতে পারো।


//   async getSingleProduct(req, res, next) {

//     try {

//         const product = await inventory.findOne({
//             _id: { $eq: req.params.id }
//         });

//         if (!product) {

//             return res.status(404).json({
//                 success: false,
//                 message: "Product not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             data: product
//         });

//     } catch (error) {

//         next(error);
//     }
// }

//   // UPDATE PRODUCT


// //  async updateProduct(req, res,next) {
// //     try {
// //       const product = await Product.findByIdAndUpdate(
// //         req.params.id,

// //         req.body,

// //         {
// //           new: true,
// //           runValidators: true,
// //         },
// //       );

// //       if (!product) {
// //         return res.status(404).json({
// //           success: false,

// //           message: "Product not found",
// //         });
// //       }

// //       res.status(200).json({
// //         success: true,

// //         message: "Product updated successfully",

// //         data: product,
// //       });
// //     } catch (error) {
// //       // res.status(500).json({

// //       //     success: false,

// //       //     message: error.message
// //       // });

// //       next(error);
// //     }
// //   }




//   async updateProduct(req, res,next) {
//     try {
//       const product = await inventory.findByIdAndUpdate(
//             req.params.id,
//             {
//                 $set: req.body
//             },
//             {
//                 new: true
//             }
//         );

//         // res.status(200).json({
//         //     success: true,
//         //     product
//         // });

//       if (!product) {
//         return res.status(404).json({
//           success: false,

//           message: "Product not found",
//         });
//       }

//       res.status(200).json({
//         success: true,

//         message: "Product updated successfully",

//         data: product,
//       });
//     } catch (error) {
//       // res.status(500).json({

//       //     success: false,

//       //     message: error.message
//       // });

//       next(error);
//     }
//   }





//   // DELETE PRODUCT

// // async deleteProduct(req, res ,next) {
// //     try {
// //       const product = await Product.findByIdAndDelete(req.params.id);

// //       if (!product) {
// //         return res.status(404).json({
// //           success: false,

// //           message: "Product not found",
// //         });
// //       }

// //       res.status(200).json({
// //         success: true,

// //         message: "Product deleted successfully",
// //       });
// //     } catch (error) {
// //       // res.status(500).json({

// //       //     success: false,

// //       //     // message: error.message
// //       // });

// //       // ///////use error middleware

// //       next(error);
// //     }
// //   } 


// // তুমি যদি MongoDB operators ব্যবহার করে deleteProduct করতে চাও তাহলে findByIdAndDelete() এর বদলে 
// // findOneAndDelete() ব্যবহার করতে পারো।

//   async deleteProduct(req, res, next) {

//     try {

//         const product = await inventory.findOneAndDelete({
//             _id: { $eq: req.params.id }
//         });

//         if (!product) {

//             return res.status(404).json({
//                 success: false,
//                 message: "Product not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             message: "Product deleted successfully"
//         });

//     } catch (error) {

//         next(error);
//     }
// }
// }

// module.exports = new ProductController();
