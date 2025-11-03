import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useGetProductQuery } from "../../../client-redux/apis/product.api";

const Trending = () => {
    const { data, isLoading, isError } = useGetProductQuery();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="d-flex justify-content-center py-5">
                <Spinner animation="border" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center text-danger py-5">
                Failed to load products.
            </div>
        );
    }

    const products = data?.result || [];

    return (
        <section className="py-5">
            <Container>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="fw-bold mb-0">Trending Products</h4>
                    <a href="#" className="text-primary small fw-bold">
                        See everything →
                    </a>
                </div>

                <Row>
                    {products.length === 0 ? (
                        <p className="text-center text-muted">
                            No products available.
                        </p>
                    ) : (
                        products.map((product) => (
                            <Col
                                key={product._id}
                                md={3}
                                sm={6}
                                className="mb-4 text-center"
                            >
                                <div
                                    className="p-2 shadow-sm rounded bg-white h-100"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => navigate(`/details/${product._id}`)}
                                >
                                    {/* Product Image */}
                                    <img
                                        src={product.image?.[0]}
                                        alt={product.name}
                                        className="img-fluid mb-3"
                                        style={{
                                            maxHeight: "200px",
                                            objectFit: "contain",
                                        }}
                                    />

                                    {/* Product Name & Variant */}
                                    <p className="text-muted small mb-1">
                                        {product.varients?.[0]?.name || "Default"}
                                    </p>
                                    <h6 className="fw-semibold">{product.name}</h6>

                                    {/* Price */}
                                    <p className="fw-bold mb-2">
                                        ₹{product.varients?.[0]?.price || "N/A"}/-
                                    </p>

                                    {/* Colors */}
                                    <div className="d-flex justify-content-center gap-2">
                                        {product.varients?.[0]?.colors?.map(
                                            (color, idx) => (
                                                <span
                                                    key={idx}
                                                    style={{
                                                        display: "inline-block",
                                                        width: "14px",
                                                        height: "14px",
                                                        borderRadius: "50%",
                                                        backgroundColor: color,
                                                        border: "1px solid #ddd",
                                                    }}
                                                />
                                            )
                                        )}
                                    </div>
                                </div>
                            </Col>
                        ))
                    )}
                </Row>
            </Container>
        </section>
    );
};

export default Trending;