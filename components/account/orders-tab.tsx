"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth, type Order } from "@/contexts/auth-context"
import { Package, ChevronRight, Truck, CheckCircle, Clock, XCircle } from "lucide-react"

const statusConfig = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-600 bg-yellow-50" },
  processing: { label: "Processing", icon: Package, color: "text-blue-600 bg-blue-50" },
  shipped: { label: "Shipped", icon: Truck, color: "text-purple-600 bg-purple-50" },
  delivered: { label: "Delivered", icon: CheckCircle, color: "text-green-600 bg-green-50" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-600 bg-red-50" },
}

type StatusFilter = "all" | Order["status"]

export function OrdersTab() {
  const { orders } = useAuth()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")

  const filteredOrders = statusFilter === "all" ? orders : orders.filter((order) => order.status === statusFilter)

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h1 className="font-serif text-2xl font-medium mb-6">My Orders</h1>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {(["all", "pending", "processing", "shipped", "delivered", "cancelled"] as StatusFilter[]).map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${
              statusFilter === status ? "bg-foreground text-background" : "bg-muted hover:bg-muted/80"
            }`}
          >
            {status === "all" ? "All" : statusConfig[status].label}
            {statusCounts[status] > 0 && <span className="ml-2 text-xs">({statusCounts[status]})</span>}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <Package className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
          <p className="text-muted-foreground mb-4">
            {statusFilter === "all" ? "No orders yet" : `No ${statusConfig[statusFilter].label.toLowerCase()} orders`}
          </p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon
            return (
              <div key={order.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm ${statusConfig[order.status].color}`}
                  >
                    <StatusIcon className="h-4 w-4" />
                    {statusConfig[order.status].label}
                  </div>
                </div>

                <div className="flex gap-4 overflow-x-auto pb-2 mb-4">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex-shrink-0 flex items-center gap-3">
                      <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                        <img
                          src={item.productImage || "/placeholder.svg"}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.size} / {item.color} x{item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <div className="flex-shrink-0 w-16 h-16 bg-muted rounded-lg flex items-center justify-center text-sm text-muted-foreground">
                      +{order.items.length - 3}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <p className="font-medium">${order.total.toFixed(2)}</p>
                  <Button variant="ghost" size="sm" className="text-sm">
                    View Details
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
