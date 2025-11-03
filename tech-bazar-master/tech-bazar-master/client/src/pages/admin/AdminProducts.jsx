import { useEffect, useState } from 'react'
import { useClientAdminCreateProductMutation, useClientAdminDeleteProductMutation, useClientAdminGetProductsQuery } from '../../client-redux/apis/client-admin-api'
import Modal from '../../components/admin/Modal'
import { toast } from 'react-toastify'

const AdminProducts = () => {
    const [createProduct, { isLoading: createisLoading, isSuccess: createisSuccess }] = useClientAdminCreateProductMutation()
    const { data } = useClientAdminGetProductsQuery()
    const [deleteProduct, { isLoading }] = useClientAdminDeleteProductMutation()
    const [show, setShow] = useState(false)
    const [varients, setVarients] = useState([
        { name: "", price: "", desc: "", color: "", ram: "", processor: "", ssd: "" }
    ])
    const [productData, setProductData] = useState({
        name: "",
        brand: "",
        category: "",
        image: [],
    })

    const handleChange = e => {
        const { value, name, type, files } = e.target
        if (type === "file") {
            const preview = []
            for (const key in files) {
                if (key !== "length" && key !== "item") {
                    preview.push(URL.createObjectURL(files[key]))
                }
            }
            setProductData({ ...productData, [name]: files, preview })
        } else {
            setProductData({ ...productData, [name]: value })
        }
    }
    const handleSubmit = () => {
        const fd = new FormData()

        fd.append("varients", JSON.stringify(varients))


        fd.append("name", productData.name)
        fd.append("brand", productData.brand)
        fd.append("category", productData.category)
        for (const item of productData.image) {
            fd.append("image", item)

        }
        createProduct(fd)
    }
    useEffect(() => {
        if (createisSuccess) {
            setShow(false)
            setVarients([
                { name: "", price: "", desc: "", color: "", ram: "", processor: "", ssd: "" }
            ])
            setProductData({ ...productData, preview: [] })
            toast.success("product create success")
        }
    }, [createisSuccess])
    if (isLoading || createisLoading) {
        return <div>Please Wait ...</div>
    }
    return <>

        <div className='text-right my-4'>
            <button onClick={e => setShow(true)} className='btn-primary'>Add</button>
            {
                show && <Modal show={show} onClose={setShow}>

                    <input onChange={handleChange} name='name' type="text" placeholder='Enter Name' />
                    <input onChange={handleChange} name='brand' type="text" placeholder='Enter Brand' />
                    <input multiple onChange={handleChange} name='image' type="file" placeholder='Enter Image' />
                    {
                        productData.preview && productData.preview.map(item => <img className='size-10' src={item} alt="" />)
                    }

                    <select onChange={handleChange} name="category">
                        <option >Choose Category</option>
                        <option value="gaming">gaming</option>
                        <option value="everyday">everyday</option>
                        <option value="pro">pro</option>
                    </select>

                    <button onClick={e => setVarients(varients.length === 3 ? varients : [...varients, { name: "", price: "", desc: "", color: "", ram: "", processor: "", ssd: "" }])} className='btn-primary'>+1</button>
                    <div>
                        {
                            varients.map((item, index) => <div>
                                <hr />
                                <button
                                    onClick={e => setVarients(varients.filter((_, i) => i !== index))}
                                    className='btn-danger'>remove {index}</button>
                                <hr />

                                {
                                    Object.keys(item).map(singleVarient => <input
                                        type="text"
                                        value={varients[index][singleVarient]}
                                        onChange={e => {
                                            const copy = [...varients]
                                            copy[index][singleVarient] = e.target.value
                                            setVarients(copy)
                                        }}
                                        placeholder={`Enter ${singleVarient}`} />)
                                }
                            </div>)
                        }

                        <button onClick={handleSubmit} className='btn-primary w-full'>Add</button>
                    </div>
                </Modal>
            }
        </div >
        {
            data && <div className='overflow-hidden shadow-sm outline-1 outline-black/5 sm:rounded-lg'>
                <table className='relative min-w-full divide-y divide-gray-300'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>brand</th>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>name</th>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>image</th>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>category</th>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>varients</th>
                            <th className='py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6'>actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.result.map(item => <tr key={item._id} className='even:bg-gray-50'>
                                <td className='px-3 py-4 text-sm whitespace-nowrap text-gray-500'>{item.brand}</td>
                                <td className='px-3 py-4 text-sm whitespace-nowrap text-gray-500'>{item.name}</td>
                                <td className='px-3 py-4 text-sm whitespace-nowrap text-gray-500'>
                                    {
                                        item.image.map(singleImage => <img className="size-12 rounded-full" key={singleImage} src={singleImage} alt="" />)
                                    }
                                </td>
                                <td className='px-3 py-4 text-sm whitespace-nowrap text-gray-500'>{item.category}</td>
                                <td className='px-3 py-4 text-sm whitespace-nowrap text-gray-500'>
                                    {
                                        item.varients.map(model => <div key={model._id}>
                                            <h1>{model.name}</h1>
                                            <p>{model.price}</p>
                                            <p>{model.desc}</p>
                                            <p>{model.colors}</p>
                                            <p>{model.ram}</p>
                                            <p>{model.ssd}</p>
                                            <p>{model.processor}</p>
                                        </div>)
                                    }
                                </td>
                                <td>
                                    <button className='btn-primary'>Edit</button>
                                    <button className='btn-danger' onClick={e => deleteProduct(item._id)}>Remove</button>
                                </td>
                            </tr>)
                        }
                    </tbody>
                </table>
            </div>
        }
    </>
}

export default AdminProducts