 //https://mongoosejs.com/docs/5.x/docs/deprecations.html

 const Product = require('../models/product.model.js');


function isEmpty(object) {
  for (var obj in object) {
    if (object.hasOwnProperty(obj))
      return false;
  }
  return JSON.stringify(object) === JSON.stringify({});
}


exports.create = (req, res) => {
  if (isEmpty(req.body)) {
    return res.status(400).send({
      message: 'Product content cannot be empty'
    });
  }

  const newProduct = new Product({
    title: req.body.title || 'No product title',
    description: req.body.description,
    price: req.body.price,
    company: req.body.company
  });

  newProduct.save()
    .then(() => {
      res.status(201).send({ message: 'Product created successfully' });
    })
    .catch(error => {
      console.error(error);
      res.status(500).send({ message: 'An error occurred during creation' });
    });
};


exports.findAll = (req, res) => {
  Product.find()
    .then(products => {
      res.send(products);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || 'Something went wrong while retrieving products.'
      });
    });
};


exports.findOne = (req, res) => {
  Product.findById(req.params._id)
    .then(product => {
     /*  if (!product) {
        return res.status(404).send({
          message: 'Not found product by id ' + req.params._id
        });
      } */
      res.send(product);
    })
    .catch(err => {
      if (err.kind === 'ObjectId') {
        return res.status(404).send({
          message: 'Not found product by id ' + req.params._id
        });
      }
      return res.status(500).send({
        message: 'Something went wrong retrieving product by id ' + req.params._id
      });
    });
};


 exports.update = (req, res) => {
  if (isEmpty(req.body)) {
    return res.status(400).send({
      message: 'Product content cannot be empty'
    });
  }

  Product.findByIdAndUpdate(req.params._id, {
    title: req.body.title || 'No product title',
    description: req.body.description,
    price: req.body.price,
    company: req.body.company
  } , { new: true } ) //restituisce il documento aggiornato (coppia nuova)
    .then(() => {
      res.send({ message: 'Product updated successfully' });
    })
    .catch(err => {
      if (err.kind === 'ObjectId') {
        return res.status(404).send({
          message: 'Not found product by id ' + req.params._id
        });
      }
      return res.status(500).send({
        message: 'Something went wrong updating product by id ' + req.params._id
      });
    });
}; 


exports.delete = (req, res) => {
  Product.findByIdAndDelete(req.params._id)
    .then(product => {
      if (!product) {
        return res.status(404).send({
          message: 'Not found product by id: ' + req.params._id
        });
      }
      res.send({ message: 'Product deleted successfully' });
    })
    .catch(error => {
      if (error.kind === 'ObjectId') {
        return res.status(404).send({
          message: 'Not found product by id: ' + req.params._id
        });
      }
      return res.status(500).send({
        message: 'Something went wrong deleting product by id: ' + req.params._id
      });
    });
};


  