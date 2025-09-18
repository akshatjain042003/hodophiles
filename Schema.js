const Joi =require('joi');

module.exports.listingSchema=Joi.object({
    title:Joi.string().required(),
    image: Joi.string().allow("",null),
    description: Joi.string().required(),
    location: Joi.string().required(),
    price: Joi.number().required().min(0),
    country: Joi.string().required()
});

module.exports.reviwschm=Joi.object({
    review:Joi.object({
        comment:Joi.string().required(),
        rating:Joi.number().required().min(1).max(5),
    }).required()
});