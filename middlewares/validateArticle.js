const joi = require('joi');
const articleSchema = joi.object(
    {
        title: 
        joi.string().min(3).required(),

        content:
        joi.string().min(10).required(),

        author:
        joi.string().required(),

        tags:
        joi.array().items(joi.string()).optional(),

})

const validateArticle = (req, res, next) => {
    const {error} = 
    articleSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
};
module.exports = validateArticle;