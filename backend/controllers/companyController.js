const Company = require("../models/company");

const registerCompany = async (req, res) => {
    try {
        const {name} = req.body
        if(!name) {
            return res.status(400).json({
                message: 'Company name is required',
                success: false,
            })
        }
        const company = await Company.findOne({name: name})
        if (company) {
            return res.status(400).json({
                message: "You can't register same company",
                success: false,
            })                        
        }

        const newcompany = await Company.create({
            name: name,
            success: true
        })
        return res.status(201).json({
            message: 'Company created successfully',
            company: newcompany,
            success: true,
        })
    } catch (error) {
        console.log(error);
        
    }
}

const getCompany = async (req, res) => {
    try {
        const userId = req.id
        const companies = await Company.find({})
        if(!companies.length) {
            return res.status(404).json({
                message: 'Companies not found',
                success: false,
            })
        }
        return res.status(200).json({
            companies,
            success: true,
        })
    } catch (error) {
        console.log(error);
        
    }
}

const getCompanybyId = async (req, res) => {
    try {
        const companyId = req.params.id
        const company = await Company.findById(companyId)
        if(!company) {
            return res.status(404).json({
                message: 'Company not found',
                success: false,
            })
        }
        return res.status(200).json({
            company,
            success: true,
        })
    } catch (error) {
        console.log(error);
        
    }
}

const updateCompany = async (req, res) => {
    try {
        const {name, description, website, location} = req.body
        const file = req.file
        const updateData = {name, description, website, location}
        const company = await Company.findByIdAndUpdate(req.params.id,
            updateData,
            {new: true}
        )
        if(!company) {
            return res.status(404).json({
                message: 'Company not found',
                success: false,
            })
        }
        return res.status(200).json({
            message: 'Company information updated',
            success: true,
        })
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = { registerCompany, getCompany, getCompanybyId, updateCompany }