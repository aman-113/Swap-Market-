import React, { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import "./AddItem.css"
import user_context from '../context/user_context';
import get_price from '../../Back_End/price_predictor.js';
import { useNavigate } from 'react-router-dom';



const AddItemForm = () => {
    const [itemType, setItemType] = useState('');
    const { register, handleSubmit, reset, setError, formState: { isSubmitting, errors } } = useForm();
    const { user, setuser } = useContext(user_context);
    const [price, setPrice] = useState(null)
    const [itemDetail, setItemDetail] = useState(null)
    const [isSub, setIsSub] = useState(false)
    const navigate = useNavigate()


    const handleItemTypeChange = (e) => {
        setItemType(e.target.value);
        reset();
    };

    const handleCancel = () =>{
        setPrice(null)
    }

    const handleAddItem = async () =>{
        setIsSub(true)
        const res = await fetch(`http://localhost:3000/addItem/${user.id}`, {
            method: 'POST',
            body: itemDetail,
        });

        if (res.ok) {
            let item_id = await res.json()
            item_id = item_id.item_id
            setIsSub(false)
            alert("item has been added")
            navigate(`/viewItem/${item_id}`)
        }
        else {
            alert("there is some problem. please try again later")
            setIsSub(false)
        }
    }

    const onSubmit = async (data) => {
        const form = new FormData()
        if (itemType == 'Andriod') {
            const title = `${data.company} ${data.model_name}`
            const descri = `${title}, ${data.ram} GB RAM, ${data.storage} GB Storage, condition is ${data.condition}`
            form.append('title', title)
            form.append('descri', descri)
            form.append('buy_date', data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        if (itemType == 'iphone') {
            const title = data.model_name
            console.log(title)
            const descri = `${title}, ${data.storage} GB Storage, condition is ${data.condition}`
            form.append('title', title)
            form.append("descri", descri)
            form.append("buy_date", data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        if (itemType == 'laptop') {
            const title = `${data.company} ${data.model_name}`
            const descri = `${title}, ${data.ram}GB RAM, ${data.storage}GB Disk space, ${data.operating_system}, ${data.genration}, ${data.processor}, condition is ${condition}`
            form.append('title', title)
            form.append('descri', descri)
            form.append('buy_date', data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        if (itemType == 'Washing Machine') {
            const title = `${data.company} ${data.model_name} ${data.type} ${itemType}`
            const descri = `${title}, enery rating is ${data.energy_rating}, capacity is ${data.loadCapacity}Kg, condition is ${data.condition}`
            form.append('title', title)
            form.append('descri', descri)
            form.append('buy_date', data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        if (itemType == 'Refrigerator') {
            const title = `${data.company} ${model_name} ${itemType}`
            const descri = `${title}, enery rating is ${data.energy_rating}, capacity is ${data.capacity}Kg, condition is ${data.condition}`
            form.append('title', title)
            form.append('descri', descri)
            form.append('buy_date', data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        if (itemType == 'Television') {
            const title = `${data.company} ${data.model_name} ${itemType}`
            const descri = `${title}, ${data.display_type} ${data.display_size} inch, opreating system is ${data.operating_system}, enery rating is ${data.energy_rating}, condition is ${data.condition}`
            form.append('title', title)
            form.append('descri', descri)
            form.append('buy_date', data.buy_date)
            for (let i = 0; i < data.item_img.length; i++) {
                form.append('img_list', data.item_img[i])
            }
        }

        const cost = await get_price(form.get("descri"),form.get('buy_date'))
        if (cost){
            form.append('price', cost)
            setPrice(cost)
            setItemDetail(form)
        } else {
            alert("There is no item match in the real world");
        }
    };

    return (

    <>
        <form onSubmit={handleSubmit(onSubmit)} className='form-container' >
            <div className='form-group'>
                <label htmlFor="itemType">Select Item Type:</label>
                <select id="itemType" value={itemType} onChange={handleItemTypeChange} className='form-select'>
                    <option value="">-- Select Item --</option>
                    <option value="Andriod">Andriod</option>
                    <option value="iphone">Iphone</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Washing Machine">Washing Machine</option>
                    <option value="Refrigerator">Refrigerator</option>
                    <option value="Television">Television</option>
                </select>
            </div>

            {itemType === 'Andriod' && (
                <>
                    <div className='form-group'>
                        <label>RAM (GB):</label>
                        <input type="text" {...register('ram', {
                            required: { value: true, message: "RAM is required" }
                        })} className='form-input' />
                        {errors.ram && <p className="error-message">{errors.ram.message}</p>}
                    </div>
                    <div className='form-group'>
                        <label>Storage (GB):</label>
                        <input type="text" {...register('storage', {
                            required: { value: true, message: "Storage is required" }
                        })} className='form-input' />
                        {errors.storage && <p className="error-message">{errors.storage.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date</label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: "Buy date is required" }
                        })} className='form-input' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" {...register("company", {
                            required: { value: true, message: "Company is required" }
                        })} className='form-input' />
                        {errors.company && <p className="error-message">{errors.company.message}</p>}
                    </div>
                    <div className="from-group">
                        <label>Model Name</label>
                        <input type="text" name="" id="" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='form-input' />
                        {errors.model && <p className="error-message">{errors.model.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition</label>
                        <select {...register("condition", {
                            required: { value: true, message: "Condition is required" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average</option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register('item_img', {
                            required: "At least one photo is required"
                        })} className='form-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>

                </>
            )}

            {itemType === 'iphone' && (
                <>
                    <div className="from-group">
                        <label>Storage (GB): </label>
                        <input type="text" {...register('storage', {
                            required: { value: true, message: "Storage is required" }
                        })} className='from-input' />
                        {errors.storage && <p className="error-message">{errors.storage.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date: </label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: "Buy date is required" }
                        })} className='from-input' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Model Name: </label>
                        <input type="text" name="" id="" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='from-input' />
                        {errors.model && <p className="error-message">{errors.model.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition: </label>
                        <select {...register("condition", {
                            required: { value: true, message: "Condition is required" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average: </option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register("item_img", {
                            required: { value: true, message: "Atleast one photo is required" }
                        })} className='from-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>
                </>
            )}

            {itemType === 'Laptop' && (
                <>
                    <div className="form-group">
                        <label>RAM (GB):</label>
                        <input type="text" {...register('ram', {
                            required: { value: true, message: "RAM is required" }
                        })} className='form-input' />
                        {errors.ram && <p className="error-message">{errors.ram.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Storage (GB):</label>
                        <input type="text" {...register('storage', {
                            required: { value: true, message: "Storage is required" }
                        })} className='form-input' />
                        {errors.storage && <p className="error-message">{errors.storage.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" {...register("company", {
                            required: { value: true, message: "Company is required" }
                        })} className='form-input' />
                        {errors.company && <p className="error-message">{errors.company.message}</p>}
                    </div>
                    <div className="from-group">
                        <label>Model Name</label>
                        <input type="text" name="" id="" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='form-input' />
                        {errors.model && <p className="error-message">{errors.model.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Operating System: </label>
                        <input type="text"{...register("operating_system", {
                            required: { value: true, message: "Operating System is required" }
                        })} className='form-input' />
                        {errors.operating_system && <p className="error-message">{errors.operating_system.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date: </label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: "Buy Date is required" }
                        })} className='form-input' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Processor: </label>
                        <input type='text' {...register("processor", {
                            required: { value: true, message: "Processor is required" }
                        })} className='form-input'>
                        </input>
                        {errors.processor && <p className="error-message">{errors.processor.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Genration: </label>
                        <input type='text' {...register("genration", {
                            required: { value: true, message: "Genration is required" }
                        })} className='form-select'>
                        </input>
                        {errors.genration && <p className="error-message">{errors.genration.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition: </label>
                        <select {...register("condition", {
                            required: { value: true, message: "Condition is required" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average: </option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register("item_img", {
                            required: { value: true, message: "Atleast one photo is required" }
                        })} className='form-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>
                </>
            )}

            {itemType === 'Washing Machine' && (
                <>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" {...register("company", {
                            required: { value: true, message: "Company is required" }
                        })} className='form-input' />
                        {errors.company && <p className="error-message">{errors.company.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Type</label>
                        <select {...register("type", {
                            required: { value: true, message: "Type is required" }
                        })} className='form-select'>
                            <option value="semi automatic">Semi Automatic</option>
                            <option value="fully automatic">Fully Automatic</option>
                        </select>
                        {errors.type && <p className="error-message">{errors.type.message}</p>}
                    </div>
                    <div className="from-group">
                        <label>Model Name</label>
                        <input type="text" name="" id="" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='form-input' />
                        {errors.model && <p className="error-message">{errors.model.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Load Capacity (KG):</label>
                        <input type="text" {...register('loadCapacity', {
                            required: { value: true, message: "Load Capacity is required" }
                        })} className='form-input' />
                        {errors.loadCapacity && <p className="error-message">{errors.loadCapacity.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Energy Rating</label>
                        <select {...register("energy_rating", {
                            required: { value: true, message: "Energy Rating is required" }
                        })} className='form-select'>
                            <option value="1">1 Star</option>
                            <option value="2">2 Star</option>
                            <option value="3">3 Star</option>
                            <option value="4">4 Star</option>
                            <option value="5">5 Star</option>
                        </select>
                        {errors.energy_rating && <p className="error-message">{errors.energy_rating.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date: </label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: "Buy Date is required" }
                        })} className='form-select' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition: </label>
                        <select {...register("condition", {
                            required: { value: true, message: "condition is required" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average: </option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register("item_img", {
                            required: { value: true, message: "Atleast one photo is required" }
                        })} className='form-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>
                </>
            )}

            {itemType === 'Refrigerator' && (
                <>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" {...register("company", {
                            required: { value: true, message: "company is required" }
                        })} className='form-input' />
                        {errors.company && <p className="error-message">{errors.company.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Model Name</label>
                        <input type="text" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='form-input' />
                        {errors.model_name && <p className="error-message">{errors.model_name.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Capacity(Liters)</label>
                        <input type="text" {...register("capacity", {
                            required: { value: true, message: "Capacity is required" }
                        })} className='form-input' />
                        {errors.capacity && <p className="error-message">{errors.capacity.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Energy Rating</label>
                        <select {...register("energy_rating", {
                            required: { value: true, message: "Energy Rating is required" }
                        })} className='form-select'>
                            <option value="1">1 Star</option>
                            <option value="2">2 Star</option>
                            <option value="3">3 Star</option>
                            <option value="4">4 Star</option>
                            <option value="5">5 Star</option>
                        </select>
                        {errors.energy_rating && <p className="error-message">{errors.energy_rating.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date: </label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: "Buy Date is required" }
                        })} className='form-input' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition: </label>
                        <select {...register("condition", {
                            required: { value: true, message: "Condition is reuired" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average: </option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register("item_img", {
                            required: { value: true, message: "Atleast one photo is required" }
                        })} className='form-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>
                </>
            )}

            {itemType === 'Television' && (
                <>
                    <div className="form-group">
                        <label>Company</label>
                        <input type="text" {...register("company", {
                            required: { value: true, message: "Comapny is required" }
                        })} className='form-input' />
                        {errors.company && <p className="error-message">{errors.company.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Model Name</label>
                        <input type="text" {...register("model_name", {
                            required: { value: true, message: "Model Name is required" }
                        })} className='form-input' />
                        {errors.model_name && <p className="error-message">{errors.model_name.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Display Type</label>
                        <input type="text" {...register("display_type", {
                            required: { value: true, message: "Display type is required" }
                        })} className='form-input' />
                        {errors.display_type && <p className="error-message">{errors.display_type.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Display Size</label>
                        <input type="text" {...register("display_size", {
                            required: { value: true, message: "Display size is required" }
                        })} className='form-input' />
                        {errors.display_size && <p className="error-message">{errors.display_size.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Operating System</label>
                        <input type="text" {...register("operating_system", {
                            required: { value: true, message: "Operating system is reuired" }
                        })} className='form-input' />
                        {errors.operating_system && <p className="error-message">{errors.operating_system.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Buy Date: </label>
                        <input type="date" {...register("buy_date", {
                            required: { value: true, message: 'Buy date is reuired' }
                        })} className='form-input' />
                        {errors.buy_date && <p className="error-message">{errors.buy_date.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Energy Rating</label>
                        <select {...register("energy_rating", {
                            required: { value: true, message: "Energy rating is reuired" }
                        })} className='form-select'>
                            <option value="1">1 Star</option>
                            <option value="2">2 Star</option>
                            <option value="3">3 Star</option>
                            <option value="4">4 Star</option>
                            <option value="5">5 Star</option>
                        </select>
                        {errors.energy_rating && <p className="error-message">{errors.energy_rating.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Condition: </label>
                        <select {...register("condition", {
                            required: { value: true, message: "Condition is required" }
                        })} className='form-select'>
                            <option value="">---Select Condition---</option>
                            <option value="Flawless">Flawless</option>
                            <option value="Good">Good</option>
                            <option value="Average">Average</option>
                            <option value="Below Average">Below Average: </option>
                        </select>
                        {errors.condition && <p className="error-message">{errors.condition.message}</p>}
                    </div>
                    <div className="form-group">
                        <label>Upload photos of Item: </label>
                        <input type="file" accept='image/*' multiple {...register("item_img", {
                            required: { value: true, message: "Atleast one photo is required" }
                        })} className='form-input' />
                        {errors.item_img && <p className="error-message">{errors.item_img.message}</p>}
                    </div>
                </>
            )}

            {price == null && (<button
                type="submit"
                className={`${(isSubmitting || itemType === '') ? "disable" : "button-6"}`}
                disabled={isSubmitting || itemType === ''}>
                Generate Price
            </button>)}

        </form>
        {itemDetail != null && price !== null && (<div className="price">
            <h2>{price}</h2>
            <button className='button-6' onClick={handleAddItem} disabled={isSub}>Add Product</button>
            <button className='button-6' onClick={()=>{handleCancel}} disabled={isSub} >Cancel</button>
        </div>)}

        </>
    );
};

export default AddItemForm;

