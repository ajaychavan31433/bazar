import React from "react";
import {
    Container,
    Row,
    Col,
    Breadcrumb,
    Button,
    Image,
    Spinner,
    Card,
} from "react-bootstrap";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../../../client-redux/apis/product.api";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../client-redux/slices/client-auth-slice";
import { useState } from "react";
import { useEffect } from "react";
// import { useGetProductByIdQuery } from "../../../client-redux/apis/product-api";

export default function ProductDetails() {
    const [selectedVarient, setSelectedVarient] = useState()
    const dispatch = useDispatch()
    const { id } = useParams();
    const { data, isLoading, isError, isSuccess } = useGetProductByIdQuery(id);

    useEffect(() => {
        if (isSuccess) {
            setSelectedVarient(data.product.varients[0])
        }
    }, [isSuccess])

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center py-5">
                <Spinner animation="border" />
            </div>
        );
    }

    if (isError) {
        return (
            <p className="text-center text-danger">Failed to load product.</p>
        );
    }

    const product = data?.product;

    if (!product) {
        return <p className="text-center text-warning">No product found.</p>;
    }

    return (
        <Container className="py-5">
            {/* Breadcrumb */}
            <Breadcrumb>
                <Breadcrumb.Item href="#">Products</Breadcrumb.Item>
                <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
            </Breadcrumb>

            <Row className="mt-4">
                {/* Images */}
                <Col md={6}>
                    <Row>
                        {product.image?.map((img, i) => (
                            <Col xs={6} key={i} className="mb-3">
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Image
                                        src={img}
                                        alt={`Product ${i}`}
                                        fluid
                                        rounded
                                        className="shadow-sm"
                                    />
                                </motion.div>
                            </Col>
                        ))}
                    </Row>
                </Col>

                {/* Product Info */}
                <Col md={6}>
                    <h2>{product.name}</h2>
                    <h3 className="text-primary">
                        ₹{selectedVarient?.price || "N/A"}/-
                    </h3>

                    <p className="mt-3">{selectedVarient?.name}</p>
                    <p className="mt-3">{selectedVarient?.desc}</p>

                    <h5>Highlights</h5>
                    <ul>
                        {product.category?.map((c, i) => (
                            <li key={i}>{c}</li>
                        ))}
                    </ul>

                    <h5>Details</h5>
                    <p>
                        Processor: {selectedVarient?.processor} <br />
                        RAM: {selectedVarient?.ram} <br />
                        SSD: {selectedVarient?.ssd} <br />
                        Stock: {selectedVarient?.stock}
                    </p>

                    <Row>
                        {
                            product?.varients?.map(item => <Col>
                                <Card onClick={e => setSelectedVarient(item)}>
                                    <Card.Body>{item.name} {item.processor}</Card.Body>
                                </Card>
                            </Col>)
                        }
                    </Row>

                    <Button onClick={e => dispatch(addToCart({ ...selectedVarient, image: product.image[0] }))} variant="primary" size="lg" className="mt-3">
                        Add to Bag
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}