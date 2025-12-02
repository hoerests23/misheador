import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  Typography,
  Button,
  Space,
  Divider,
  Spin,
  Result,
  Table,
} from "antd";
import { CheckCircleOutlined, HomeOutlined } from "@ant-design/icons";
import { obtenerVentaPorId, type VentaResponse } from "~/components/api/VentasApi";

const { Title, Text } = Typography;

export default function ConfirmacionVenta() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [venta, setVenta] = useState<VentaResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarVenta = async () => {
      try {
        if (id) {
          const data = await obtenerVentaPorId(parseInt(id));
          setVenta(data);
        }
      } catch (error) {
        console.error("Error al cargar la venta:", error);
      } finally {
        setLoading(false);
      }
    };

    cargarVenta();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  if (!venta) {
    return (
      <Result
        status="404"
        title="Venta no encontrada"
        extra={
          <Button type="primary" onClick={() => navigate("/catalogo")}>
            Volver al catálogo
          </Button>
        }
      />
    );
  }

  const columns = [
    {
      title: "Libro",
      dataIndex: ["libro", "titulo"],
      key: "titulo",
    },
    {
      title: "Autor",
      dataIndex: ["libro", "autor"],
      key: "autor",
    },
    {
      title: "Cantidad",
      dataIndex: "cantidad",
      key: "cantidad",
    },
    {
      title: "Precio Unit.",
      dataIndex: "precioUnitario",
      key: "precioUnitario",
      render: (precio: number) => `$${precio.toLocaleString("es-CL")}`,
    },
    {
      title: "Subtotal",
      dataIndex: "subtotal",
      key: "subtotal",
      render: (subtotal: number) => `$${subtotal.toLocaleString("es-CL")}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#EEEEEE] px-6 md:px-12 py-10">
      <div className="max-w-4xl mx-auto">
        <Result
          status="success"
          icon={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
          title="¡Compra realizada exitosamente!"
          subTitle={`Número de venta: ${venta.id} - Fecha: ${new Date(
            venta.fechaVenta
          ).toLocaleString("es-CL")}`}
        />

        <Card className="shadow-lg mt-6">
          <Title level={4}>Detalle de la Compra</Title>
          <Divider />

          <Table
            dataSource={venta.detalles}
            columns={columns}
            pagination={false}
            rowKey="id"
          />

          <Divider />

          <div className="flex justify-end">
            <Space direction="vertical" align="end">
              <Title level={3} className="!mb-0 text-green-600">
                Total: ${venta.total.toLocaleString("es-CL")}
              </Title>
            </Space>
          </div>
        </Card>

        <div className="flex justify-center gap-4 mt-8">
          <Button
            type="primary"
            size="large"
            icon={<HomeOutlined />}
            onClick={() => navigate("/usuario")}
          >
            Volver al Catálogo
          </Button>
        </div>
      </div>
    </div>
  );
}