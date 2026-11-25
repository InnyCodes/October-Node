import { body, param } from 'express-validator';


export const addProductSchema =[
     body('title').isString().withMessage('Title must be a string')
     .isLength({min:3, max: 120})
     .trim()
     .withMessage('Title must be between 3 and 120 characters'),
     
     body('description').isString().withMessage('Description must be a string')
     .isLength({min:3, max: 300})
     .withMessage('description must be between 3 and 300 characters'),
     body('price')
     .notEmpty()
     .withMessage('Price is required')
     .isFloat({min:0})
     .withMessage('Price must be a positive number'),
     body('image').notEmpty().withMessage('Image can not be empty')
     .isURL().withMessage('image must be a valid URL')
]


export const updateProductSchema = [
  param('id')
    .isMongoId()
    .withMessage('Invalid product ID'),

  body('title')
    .optional()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isString()
    .withMessage('Title must be a string')
    .isLength({ min: 3, max: 120 })
    .withMessage('Title must be between 3 and 120 characters'),

  body('description')
    .optional()
    .notEmpty()
    .withMessage('Description cannot be empty')
    .isString()
    .withMessage('Description must be a string')
    .isLength({ min: 3, max: 300 })
    .withMessage('Description must be between 3 and 300 characters'),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('image')
    .optional()
    .isURL()
    .withMessage('Image must be a valid URL'),
];