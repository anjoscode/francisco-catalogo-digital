CREATE TABLE IF NOT EXISTS order_checkout (
  order_id INT NOT NULL PRIMARY KEY,
  fulfillment_method VARCHAR(10) NOT NULL,
  address_details JSON NULL,
  request_key CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NULL,
  request_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NULL,
  whatsapp_number VARCHAR(15) NOT NULL,
  UNIQUE KEY uq_order_checkout_key (request_key),
  CONSTRAINT fk_order_checkout_order FOREIGN KEY (order_id) REFERENCES orders(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
