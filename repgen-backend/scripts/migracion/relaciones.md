# Llaves foráneas candidatas

Generado por relaciones.py. Propuesta sin comprobar contra los datos.

| Tabla hija | Campo | Tabla padre | Campo | Relaciones | Como único criterio | Nota |
|---|---|---|---|---|---|---|
| sat.UNIT | _idu_satUnit | inv_itm_ | _idu_satUnitUso | 54 | 54 | dirección dudosa |
| lot__lot | _id_lot | lot.PROD | _id_lot | 51 | 50 | dirección dudosa |
| lot__lot | _id_plantilla | lot_plantilla | __id_plantilla | 50 | 44 |  |
| rep.VENT_ | _id_userRec | USER_ | _id_userRec | 42 | 42 | dirección dudosa |
| contBanco.ITM | _id_banco | contBANCO | _id_banco | 34 | 34 | dirección dudosa |
| inv_itm_ | _id_presentacion | inv_presentacion | __id_presentacion | 27 | 27 |  |
| poITM | _idu_poFactura | poFACTURA | __idu_poFactura | 25 | 25 |  |
| rep.COBRANZA | _id_userRec | USER_ | _id_userRec | 25 | 25 | dirección dudosa |
| CLIENTE_ | _idu_classify4 | cliente.classify4 | _idu_classify4 | 23 | 23 |  |
| cliente.classify1 | _idu_classify1 | CLIENTE_ | _idu_classify1 | 23 | 23 | dirección dudosa |
| cliente.classify2 | _idu_classify2 | CLIENTE_ | _idu_classify2 | 23 | 23 | dirección dudosa |
| cliente.classify3 | _idu_classify3 | CLIENTE_ | _idu_classify3 | 23 | 23 | dirección dudosa |
| VENTA_ | _id_cliente | CLIENTE_ | ___id_cliente | 28 | 21 |  |
| poFACTURA | _id_prov | PROV_ | __id_prov | 26 | 21 |  |
| rep.COMP_ | _id_userRec | USER_ | _id_userRec | 21 | 21 | dirección dudosa |
| inv_cat_ | _id_node | inv_cat_ | __id_cat | 20 | 20 |  |
| sat.UNIT | _idu_satUnit | inv_itm_ | _idu_satUnitCont | 19 | 19 | dirección dudosa |
| asunto.MENSAJE | _id_userRec_v0_25_1 | USER_ | _id_userRec | 18 | 18 | dirección dudosa |
| contINGRESO | __id_bancoITM|v0.22.0.1 | contBanco.ITM | __id_bancoITM | 18 | 18 | dirección dudosa |
| contEGRESO | __id_bancoITM_v0_22_1 | contBanco.ITM | __id_bancoITM | 17 | 17 | dirección dudosa |
| inv_itm_ | _id_invITM | inv_cat_ | _id_itm | 17 | 16 | dirección dudosa |
| ventaITM_ | __id_venta | VENTA_ | __id_venta | 15 | 15 | dirección dudosa |
| poITM | _id_invITM | inv_itm_ | _id_invITM | 15 | 14 | dirección dudosa |
| CLIENTE_ | _id_repVent | rep.VENT_ | __id_repVent | 14 | 14 |  |
| contEgreso.ITM | _id_egreso | contEGRESO | __id_egreso | 14 | 14 |  |
| lot.bitEVENTO | _id_invITM | inv_itm_ | _id_invITM | 14 | 14 | dirección dudosa |
| BARRIL_ | _id_presentacion | inv_presentacion | __id_presentacion | 13 | 13 |  |
| bodegaITM | _id_bodega | BODEGA_ | _id_bodega | 13 | 13 | dirección dudosa |
| inv_itm_class1 | _idu_classify1_v0_20_0 | inv_itm_ | _idu_classify1_v0_20_0 | 13 | 13 | dirección dudosa |
| inv_itm_class3 | _idu_classify3_v0_20_0 | inv_itm_ | _idu_classify3_v0_20_0 | 13 | 13 | dirección dudosa |
| CLIENTE_ | _idu_price | inv_price_list | __idu_price | 12 | 12 |  |
| FLETE_ | _id_bodegaDestino | BODEGA_ | _id_bodega | 12 | 12 | dirección dudosa |
| FLETE_ | _id_bodegaOrigen | BODEGA_ | _id_bodega | 12 | 12 | dirección dudosa |
| inv_itm_class2 | _idu_classify2_v0_20_0 | inv_itm_ | _idu_classify2_v0_20_0 | 12 | 12 | dirección dudosa |
| inv_itm_class4 | _idu_classify4_v0_20_0 | inv_itm_ | _idu_classify4_v0_20_0 | 12 | 12 | dirección dudosa |
| bodegaITM | _idu_lotProd | lot.PROD | __idu_lotProd | 11 | 11 |  |
| poFACTURA | _id_repComp_v0_18_1 | rep.COMP_ | __id_repComp | 17 | 10 |  |
| contIngreso.ITM | _id_ingreso | contINGRESO | __id_ingreso | 10 | 10 |  |
| ventaITM_ | _id_invITM | inv_itm_ | _id_invITM | 10 | 10 | dirección dudosa |
| barril.BITACORA | _idu_barril | BARRIL_ | __idu_barril | 14 | 9 |  |
| poFACTURA | _id_po | PO_ | __id_po | 12 | 9 |  |
| poFactura.PRVSN | __idu_poFactura | poFACTURA | __idu_poFactura | 11 | 9 | dirección dudosa |
| asunto.MENSAJE | zzzv0.25.1_id_repVent | rep.VENT_ | __id_repVent | 9 | 9 |  |
| asunto.MENSAJE | zzzv0.25.1_id_repCobranza | rep.COBRANZA | _id_repCobranza | 9 | 9 |  |
| bodegaITM | _idu_poITM | poITM | __idu_poITM | 9 | 9 |  |
| contEgreso.ITM | _idu_relacionado_PoFactura | poFACTURA | __idu_poFactura | 9 | 9 |  |
| contIngreso.ITM | _id_relacionado_Venta | VENTA_ | __id_venta | 9 | 9 |  |
| lot__lot | _id_lot | calEVENTO | _idu_forgeignRec | 9 | 9 | dirección dudosa |
| sat.FORMA_PAGO | _idu_FormaPago | contBanco.ITM | _idu_formaPago_v0_22_1 | 9 | 9 | dirección dudosa |
| ventaITM_ | _idu_lotProd | lot.PROD | __idu_lotProd | 9 | 9 |  |
| lot__lot | _id_lot | lot.INSUMO | _id_lot | 10 | 8 | dirección dudosa |
| FleteITM | __id_flete | FLETE_ | __id_flete | 8 | 8 | dirección dudosa |
| poFACTURA | _id_bodegaReceptor | BODEGA_ | _id_bodega | 8 | 8 | dirección dudosa |
| sat.UNIT | _idu_satUnit | inv_presentacion | _idu_sat_unit_contenido | 8 | 8 | dirección dudosa |
| ventaITM_ | _idu_poITM | poITM | __idu_poITM | 8 | 8 |  |
| asunto.TASK | _id_userRec_Receptor_v0_25_1 | USER_ | _id_userRec | 10 | 7 | dirección dudosa |
| asunto.TASK | _id_userRec_Emisor_v0_25_1 | USER_ | _id_userRec | 10 | 7 | dirección dudosa |
| poITM | _id_po | PO_ | __id_po | 9 | 7 |  |
| PROV_ | _idu_grupo_v0_21_3_5 | prov.GRUPO | __idu_provGrupo_v0_21_3_5 | 7 | 7 |  |
| VENTA_ | _id_bodega | BODEGA_ | _id_bodega | 7 | 7 | dirección dudosa |
| api.googleDriveITM | _id_userRec_creado_v0_23_1 | USER_ | _id_userRec | 7 | 7 | dirección dudosa |
| contINGRESO | _concil_id_cliente | CLIENTE_ | ___id_cliente | 7 | 7 |  |
| sat.PS | _id_clavePS | inv_itm_ | _id_satClavePS | 7 | 7 | dirección dudosa |
| DEVO_ | _id_ventaRelate_v0_24_1 | VENTA_ | __id_venta | 6 | 6 |  |
| PO_ | zzzv0.14.0_id_proveedor | PROV_ | __id_prov | 6 | 6 |  |
| contBANCO | _id_node_v0_17_0 | contBANCO | _id_banco | 6 | 6 | dirección dudosa |
| contEgreso.ITM | _id_po_Impuestos | PO_ | __id_po | 6 | 6 |  |
| poFACTURA | _id_banco_v0_20_0 | contBANCO | _id_banco | 6 | 6 | dirección dudosa |
| satCUENTA | _id_node_v0_21_2_1 | satCUENTA | __id_cuenta_v0_21_2_1 | 6 | 6 |  |
| satCUENTA | _idu_satCuentaKey_v0_21_2_1 | contBANCO | _idu_satCuenta_v0_21_2_1 | 6 | 6 | dirección dudosa |
| inv_cat_user_info | _id_inv_cat | inv_cat_ | __id_cat | 13 | 5 |  |
| prov.userACCESO | _id_prov | PROV_ | __id_prov | 8 | 5 |  |
| asunto.MENSAJE | _idu_task_v0_25_1 | asunto.TASK | __idu_task | 7 | 5 |  |
| BARRIL_ | zSUBpoIDUv19.0active._id_lot | lot__lot | _id_lot | 6 | 5 |  |
| contBanco.userACCESO | _id_userRec_v0_22_1 | USER_ | _id_userRec | 6 | 5 | dirección dudosa |
| prov.userACCESO | _id_userRec|v0.22.1 | USER_ | _id_userRec | 6 | 5 | dirección dudosa |
| rep.COBRANZA | _id_repCobranza | CLIENTE_ | _id_repCobranza | 6 | 5 | dirección dudosa |
| BARRIL_ | active_id_bodega | BODEGA_ | _id_bodega | 5 | 5 |  |
| FleteITM | _idu_lotProduct | lot.PROD | __idu_lotProd | 5 | 5 |  |
| FleteITM | _idu_poItm | poITM | __idu_poITM | 5 | 5 |  |
| VENTA_ | _id_repVent | rep.VENT_ | __id_repVent | 5 | 5 |  |
| _0._INFO | company_Fiscal__id_RegimenFiscal | sat.regFiscal|v0.18.1 | _id_regFiscal_v0_18_1 | 5 | 5 |  |
| asunto.MENSAJE | _F_id_venta | VENTA_ | __id_venta | 5 | 5 |  |
| contEGRESO | _concil_id_cliente | CLIENTE_ | ___id_cliente | 5 | 5 |  |
| contINGRESO | zzzv0.22.1_idu_formaPago | sat.FORMA_PAGO | _idu_FormaPago | 5 | 5 |  |
| rep.PROD_ | _id_empleado | USER_ | _id_userRec | 5 | 5 | dirección dudosa |
| cliente.CONTACT | _id_cliente | CLIENTE_ | ___id_cliente | 6 | 4 |  |
| contBanco.userACCESO | _id_banco | contBANCO | _id_banco | 6 | 4 | dirección dudosa |
| prov.BANCO | _id_prov | PROV_ | __id_prov | 6 | 4 |  |
| contEGRESO | _concil_id_prov | PROV_ | __id_prov | 5 | 4 |  |
| contINGRESO | _concil_id_prov | PROV_ | __id_prov | 5 | 4 |  |
| lot_plantilla | _id_node | lot_plantilla | __id_plantilla | 5 | 4 |  |
| BARRIL_ | active_id_venta | VENTA_ | __id_venta | 4 | 4 |  |
| BARRIL_ | active_id_invItm_v0_19_0 | inv_itm_ | _id_invITM | 4 | 4 |  |
| BODEGA_ | _id_clienteConsignacion | CLIENTE_ | ___id_cliente | 4 | 4 |  |
| DEVO_ | _id_bodega_0_24_1 | BODEGA_ | _id_bodega | 4 | 4 | dirección dudosa |
| VENTA_ | area_user_facturacion_v_0_28_1r | contIngreso.ITMcfdiCancelados | _uuid_cfdiCancelado_v0_18_1 | 4 | 4 |  |
| asunto.TASK | zzzv0.25.1_id_cliente | CLIENTE_ | ___id_cliente | 4 | 4 |  |
| contEGRESO | zzzv0.22.1_idu_formaPago | sat.FORMA_PAGO | _idu_FormaPago | 4 | 4 |  |
| contEgreso.ITM | _id_relacionado_Ingreso | contINGRESO | __id_ingreso | 4 | 4 |  |
| contINGRESO | _concil_id_devo|v0.24.1 | DEVO_ | __id_devo_v0_24_1 | 4 | 4 |  |
| contIngreso.ITM | _id_relacionado_Egreso | contEGRESO | __id_egreso | 4 | 4 |  |
| devoITM | _id_devo_v0_24_1 | DEVO_ | __id_devo_v0_24_1 | 4 | 4 |  |
| lot.INSUMO | _id_invITM | inv_itm_ | _id_invITM | 4 | 4 | dirección dudosa |
| lot.INSUMO | _idu_poITM | poITM | __idu_poITM | 4 | 4 |  |
| lot.INSUMO | _idu_lotProduct | lot.PROD | __idu_lotProd | 4 | 4 |  |
| lot.INSUMO | _id_bodega | BODEGA_ | _id_bodega | 4 | 4 | dirección dudosa |
| lot__lot | _id_bodegaAlta_v0_18_3 | BODEGA_ | _id_bodega | 4 | 4 | dirección dudosa |
| lot_plantilla | _id_inv_cat_node | inv_cat_ | __id_cat | 4 | 4 |  |
| poFactura.PRVSN | _id_banco_v0_18_1 | contBANCO | _id_banco | 4 | 4 | dirección dudosa |
| poITM | zzzv0.26.1_id_invCAT | inv_cat_ | __id_cat | 4 | 4 |  |
| sat.PS | _id_clavePS | inv_cat_ | _id_satPS_carpeta | 4 | 4 | dirección dudosa |
| sat.UNIT | _idu_satUnit | inv_cat_ | _idu_satUNIT_carpeta | 4 | 4 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot.bitEVENTO | _idu_satUNIT | 4 | 4 | dirección dudosa |
| zzzv0.28.1inv.ITM.satCUENTAS | zzzv0.28.1_idu_satCUENTA|v0.21.3.1 | satCUENTA | _idu_satCuentaKey_v0_21_2_1 | 4 | 4 |  |
| asunto.TASK | _idu_asunto_v0_25_1 | CLIENTE_ | _idu_asunto_v0_25_1r | 6 | 3 | dirección dudosa |
| asunto.USER | _idu_asunto_v0_25_1 | ASUNTO_ | __idu_asunto_v0_25_1 | 5 | 3 |  |
| barril.BITACORA | bitOnly_id_lot_prodTerminado | lot__lot | _id_lot | 5 | 3 |  |
| ventaITM_ | _idu_barril | BARRIL_ | __idu_barril | 5 | 3 |  |
| BARRIL_ | active_id_cliente | CLIENTE_ | ___id_cliente | 4 | 3 |  |
| asunto.TASK | zzzv0.25.1_id_repCobranza | rep.COBRANZA | _id_repCobranza | 4 | 3 |  |
| asunto.TASK | zzzv0.25.1_id_repVent | rep.VENT_ | __id_repVent | 4 | 3 |  |
| lot.PROD | _id_presentacion | inv_presentacion | __id_presentacion | 4 | 3 |  |
| lot.PROD | _id_invITM | inv_itm_ | _id_invITM | 4 | 3 | dirección dudosa |
| BARRIL_ | active_idu_lotProd_v0_19_0 | lot.PROD | __idu_lotProd | 3 | 3 |  |
| CLIENTE_ | _idu_asunto_v0_25_1r | ASUNTO_ | __idu_asunto_v0_25_1 | 3 | 3 |  |
| DEVO_ | _id_cliente_0_24_1 | CLIENTE_ | ___id_cliente | 3 | 3 |  |
| VENTA_ | _id_venta.relacionado_07anticipo_v0_18_1 | VENTA_ | __id_venta | 3 | 3 |  |
| asunto.MENSAJE | zzzv0.25.1_id_cliente | CLIENTE_ | ___id_cliente | 3 | 3 |  |
| asunto.MENSAJE | _idu_asunto_v0_25_1 | CLIENTE_ | _idu_asunto_v0_25_1r | 3 | 3 | dirección dudosa |
| asunto.TASK | _idu_asunto_v0_25_1 | ASUNTO_ | __idu_asunto_v0_25_1 | 3 | 3 |  |
| barril.BITACORA | active_id_venta | VENTA_ | __id_venta | 3 | 3 |  |
| barril.BITACORA | active_id_cliente | CLIENTE_ | ___id_cliente | 3 | 3 |  |
| bodega.userINFO | _bodega_ID | BODEGA_ | _id_bodega | 3 | 3 | dirección dudosa |
| contBanco.ITM | zzzv0.22.1_id_egreso | contEGRESO | __id_egreso | 3 | 3 |  |
| contEGRESO | zzzv0.9.1_id_IVA_favor | PO_ | __id_po | 3 | 3 |  |
| contEGRESO | zzzv0.9.1_id_IEPS_favor | PO_ | __id_po | 3 | 3 |  |
| contEGRESO | zzzv0.22.1_id_banco | contBANCO | _id_banco | 3 | 3 |  |
| contIngreso.ITM | _id_po_impuesto | PO_ | __id_po | 3 | 3 |  |
| devoITM | _idu_poItm_v0_24_1 | poITM | __idu_poITM | 3 | 3 |  |
| devoITM | _idu_lotProd_v0_24_1 | lot.PROD | __idu_lotProd | 3 | 3 |  |
| inv_itm_ | _id_invITM | FleteITM | _id_invITM | 3 | 3 | dirección dudosa |
| inv_itm_ | _id_invITM | inv_cat_ | _id_node | 3 | 3 | dirección dudosa |
| inv_itm_ | _id_invITM | devoITM | _id_invItm_v0_24_1 | 3 | 3 | dirección dudosa |
| inv_itm_precio | _idu_price | inv_price_list | __idu_price | 3 | 3 |  |
| inv_itm_precio | _id_invITM | inv_itm_ | _id_invITM | 3 | 3 | dirección dudosa |
| lot.PROD | _id_invITM | inv_cat_ | _id_itm | 3 | 3 | dirección dudosa |
| lot.bitINSUMO | _id_invITM | inv_itm_ | _id_invITM | 3 | 3 | dirección dudosa |
| lot.bitPREP | _id_invITM | inv_itm_ | _id_invITM | 3 | 3 | dirección dudosa |
| lot__lot | _id_repProd_v0_21_3_2 | rep.PROD_ | __id_repProd | 3 | 3 |  |
| lot_instruct | _id_invITM | inv_itm_ | _id_invITM | 3 | 3 | dirección dudosa |
| poFACTURA | _idu_provBanco_v0_22_1r | prov.BANCO | __idu_provBanco | 3 | 3 |  |
| poFactura.PRVSN | zzz?v0.18.1_id_po | PO_ | __id_po | 3 | 3 |  |
| prov.TAG | _id_proveedor | PROV_ | __id_prov | 3 | 3 |  |
| prov.TAG | _id_cat | inv_cat_ | __id_cat | 3 | 3 |  |
| sat.UNIT | _idu_satUnit | lot__lot | _idu_satUnit | 3 | 3 | dirección dudosa |
| sat.regFiscal|v0.18.1 | _id_regFiscal_v0_18_1 | CLIENTE_ | _id_fiscal_regFiscal_v0_18_1 | 3 | 3 | dirección dudosa |
| ventaITM_ | zzzv0.26.1_id_invCAT | inv_cat_ | __id_cat | 3 | 3 |  |
| zzzv0.9.0compra.INSUMO_PEDIDO | _id_proveedor | PROV_ | __id_prov | 3 | 3 |  |
| report.CAT | Cat#1 | PO_ | zzzv0.9Cat1 | 6 | 2 | dirección dudosa |
| lot__lot | _id_lot | lot.bitEVENTO | _id_lot | 4 | 2 | dirección dudosa |
| lot__lot | _id_lot | lot.bitINSUMO | _id_lot | 4 | 2 | dirección dudosa |
| satCuenta.HIST | __id_cuenta_v0_21_2_1r | satCUENTA | __id_cuenta_v0_21_2_1 | 4 | 2 | dirección dudosa |
| inv_itm_precio | zzzv0.25.4_id_invCat | inv_cat_ | __id_cat | 3 | 2 |  |
| lot__lot | _id_lot | lot.bitPRODUCT | _id_lot | 3 | 2 | dirección dudosa |
| ASUNTO_ | dm_userRecID_integrante01_v0_25_1 | USER_ | _id_userRec | 2 | 2 |  |
| ASUNTO_ | dm_userRecID_integrante02_v0_25_1 | USER_ | _id_userRec | 2 | 2 |  |
| CLIENTE_ | fiscal_RFC | report.userINFO | _._RFC_Cliente|v0.22.7 | 2 | 2 |  |
| CLIENTE_ | _id_repCobranza | rep.COMP_ | __id_repComp | 2 | 2 |  |
| FleteITM | _idu_barril | BARRIL_ | __idu_barril | 2 | 2 |  |
| PO_ | zzzv0.14.0isT.Entregado.Pendiente | zzzv0.9.0compra.INSUMO_PEDIDO | _id_compra | 2 | 2 |  |
| VENTA_ | _idu_price | inv_price_list | __idu_price | 2 | 2 |  |
| VENTA_ | __id_venta | cliente.ADDENDA | ___id_venta | 2 | 2 |  |
| api.googleDriveITM | _F_IDU_asuntoTASK_v0_25_1 | asunto.TASK | __idu_task | 2 | 2 |  |
| barril.BITACORA | zzzv0.19.0_idu_process | satCuenta.userINFO | __idu_user|v0.21.2.1 | 2 | 2 |  |
| barril.BITACORA | active_id_bodega | BODEGA_ | _id_bodega | 2 | 2 |  |
| barril.BITACORA | active_id_flete | FLETE_ | __id_flete | 2 | 2 |  |
| barril.BITACORA | active_id_invItmID_v0_19_0 | inv_itm_ | _id_invITM | 2 | 2 |  |
| barril.BITACORA | active_idu_lotProd_v0_19_0 | lot.PROD | __idu_lotProd | 2 | 2 |  |
| bodegaItm.HIST | _idu_poITM | poITM | __idu_poITM | 2 | 2 |  |
| bodegaItm.HIST | _idu_lotProd | lot.PROD | __idu_lotProd | 2 | 2 |  |
| bodegaItm.HIST | _id_bodega | BODEGA_ | _id_bodega | 2 | 2 | dirección dudosa |
| cliente.status3D | _id_cliente|v0.25.1 | CLIENTE_ | ___id_cliente | 2 | 2 |  |
| contBANCO | datos_cuentaNumero | contBanco.ITM | _id_banco | 2 | 2 |  |
| contBANCO | datos_cuentaNumero | PO_ | zzzv0.9.1_id_banco_cuenta | 2 | 2 | dirección dudosa |
| contBanco.ITM | zzzv0.22.1_id_ingreso | contINGRESO | __id_ingreso | 2 | 2 |  |
| contEGRESO | zzzv0.22.1_idu_provBanco | prov.BANCO | __idu_provBanco | 2 | 2 |  |
| contEGRESO | _concil_id_ingresoIDtransfer_v0_18_1 | contINGRESO | __id_ingreso | 2 | 2 |  |
| contEgreso.ITM | periodoFiscal_avisoIsB_v0_22_7r | PROV_ | __id_prov | 2 | 2 |  |
| contEgreso.clITMs | _relate_idu_poFactura|v0.22.1 | poFACTURA | __idu_poFactura | 2 | 2 |  |
| contEgreso.clITMs | _relate_id_ingreso|v0.22.1 | contINGRESO | __id_ingreso | 2 | 2 |  |
| contINGRESO | _concil_id_egresoIDtransfer_v0_18_1 | contEGRESO | __id_egreso | 2 | 2 |  |
| contIngreso.clITMs | _relate_id_venta|v0.22.1 | VENTA_ | __id_venta | 2 | 2 |  |
| contIngreso.clITMs | _relate_id_egreso|v0.22.1 | contEGRESO | __id_egreso | 2 | 2 |  |
| devoITM | _idu_ventaITM_v0_24_1 | ventaITM_ | __idu_ventaITM | 2 | 2 |  |
| devoITM | _idu_barril_v0_24_1 | BARRIL_ | __idu_barril | 2 | 2 |  |
| devoITM | _id_venta_v0_24_1 | VENTA_ | __id_venta | 2 | 2 |  |
| inv_itm_ | _id_invITM | bodegaITM | _id_invITM | 2 | 2 | dirección dudosa |
| inv_itm_ | g._ID_recetaNODE|simGlobal|v0.21.1r | lot_plantilla | _id_node | 2 | 2 |  |
| inv_itm_ | _id_invITM | _pref.VENTA | _id_invItm_paraCierreSaldosMenores_v0_22_1 | 2 | 2 | dirección dudosa |
| inv_itm_class1 | _idu_classify1_v0_20_0 | inv_cat_ | _idu_classify1_v0_20_0 | 2 | 2 | dirección dudosa |
| inv_itm_class2 | _idu_classify2_v0_20_0 | inv_cat_ | _idu_classify2_v0_20_0 | 2 | 2 | dirección dudosa |
| inv_itm_class3 | _idu_classify3_v0_20_0 | inv_cat_ | _idu_classify3_v0_20_0 | 2 | 2 | dirección dudosa |
| inv_itm_class4 | _idu_classify4_v0_20_0 | inv_cat_ | _idu_classify4_v0_20_0 | 2 | 2 | dirección dudosa |
| lot.INSUMO | _id_presentacionSoloAplica | inv_presentacion | __id_presentacion | 2 | 2 |  |
| lot.bitPREP | _idu_proceso | lot_proceso_cat | __idu_proceso | 2 | 2 |  |
| lot.bitPRODUCT | _id_presentacion | inv_presentacion | __id_presentacion | 2 | 2 |  |
| lot__lot | _id_lot | satCuenta.HIST | __id_periodo_v0_21_2_1r | 2 | 2 |  |
| lot__lot | yield_real_percentDeEsperado_v0_22_1r | inv_cat_ | __id_cat | 2 | 2 |  |
| lot_instruct | _idu_proceso | lot_proceso_cat | __idu_proceso | 2 | 2 |  |
| poFactura.PRVSN | zzzv0.22.1_id_egreso|v0.18.1 | contEGRESO | __id_egreso | 2 | 2 |  |
| poFactura.PRVSN | _idu_provBanco_v0_22_1 | prov.BANCO | __idu_provBanco | 2 | 2 |  |
| poITM | _id_invITM | inv_cat_ | _id_itm | 2 | 2 | dirección dudosa |
| prov.CONTACT | _id_proveedor | PROV_ | __id_prov | 2 | 2 |  |
| receta.ELAB | _id_invITM | inv_itm_ | _id_invITM | 2 | 2 | dirección dudosa |
| receta.ELAB | _idu_proceso | lot_proceso_cat | __idu_proceso | 2 | 2 |  |
| receta.EVENTO | _id_invITM | inv_itm_ | _id_invITM | 2 | 2 | dirección dudosa |
| rep.ALMACEN | _id_userRec | USER_ | _id_userRec | 2 | 2 | dirección dudosa |
| rep.VENT_ | metaContenido_idu_unitSAT_Cont | sat.UNIT | _idu_satUnit | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_idu_classify2_v0_16_0 | cliente.classify2 | _idu_classify2 | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_idu_classify3_v0_16_0 | cliente.classify3 | _idu_classify3 | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_idu_classify1_v0_16_0 | cliente.classify1 | _idu_classify1 | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_id_bodega_v0_16_0 | BODEGA_ | _id_bodega | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_id_repCobranza_v0_16_0 | rep.COBRANZA | _id_repCobranza | 2 | 2 |  |
| rep.VENT_ | prefNewCliente_idu_classify4_v0_20_0 | cliente.classify4 | _idu_classify4 | 2 | 2 |  |
| report.userINFO | _._ID_repVent|v0.22.7 | rep.VENT_ | __id_repVent | 2 | 2 |  |
| report.userINFO | _._ID_Bodega|v0.21.3.5 | BODEGA_ | _id_bodega | 2 | 2 | dirección dudosa |
| report.userINFO | _._ID_Cliente|v0.22.7 | CLIENTE_ | ___id_cliente | 2 | 2 |  |
| sat.MONEDA | _idu_tipoMoneda | VENTA_ | _idu_tc_moneda_v0_16_0 | 2 | 2 | dirección dudosa |
| sat.MONEDA | _idu_tipoMoneda | poFACTURA | _idu_moneda_v0_18_1 | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | receta.ELAB | _idu_satUnit | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | receta.EVENTO | _idu_satUnit | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot.bitPREP | _idu_satUNIT | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot_instruct | _idu_satUnit | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | inv_cat_ | _idu_satUnitContenido_carpeta | 2 | 2 | dirección dudosa |
| sat.UNIT | _idu_satUnit | inv_presentacion | _idu_sat_unit_venta | 2 | 2 | dirección dudosa |
| sat.USO_CFDI | _idu_uso_cfdi | VENTA_ | _idu_cdfi_usoCDFI | 2 | 2 | dirección dudosa |
| satCUENTA | _idu_satCuentaKey_v0_21_2_1 | report.headerURLs | _idu_ReporteHeader | 2 | 2 | dirección dudosa |
| satCuenta.PERIODO | __id_periodo_bit | bodegaItm.HIST | __id_periodoBIT | 2 | 2 | dirección dudosa |
| user.ROLE | _idu_role | _0.ROLE | _idu_role | 2 | 2 | dirección dudosa |
| ventaITM.masFrequent | _id_invItm_v0_23_1 | inv_itm_ | _id_invITM | 2 | 2 | dirección dudosa |
| zzzv0.11.1compra.PROVEEDOR_VIEWER | Tag | prov.TAG | zzzv0.12.2Proveedor_Tag | 2 | 2 | dirección dudosa |
| zzzv0.11.1compra.PROVEEDOR_VIEWER | Proveedor_Link | PROV_ | z?v0.18.1Viewer_Link | 2 | 2 | dirección dudosa |
| zzzv0.23.1cliente.TAG | _id_invCAT | inv_cat_ | __id_cat | 2 | 2 |  |
| zzzv0.26.1poITM.satCUENTAS | zzzv0.26.1_idu_poITM|v0.21.3.2 | poITM | __idu_poITM | 2 | 2 |  |
| zzzv0.26.1poITM.satCUENTAS | zzzv0.26.1_idu_satCuenta|v0.21.3.2 | satCUENTA | _idu_satCuentaKey_v0_21_2_1 | 2 | 2 |  |
| zzzv0.26.1ventaITM.satCUENTAS | zzzv0.26.1_idu_satCuenta|v0.21.3.2 | satCUENTA | _idu_satCuentaKey_v0_21_2_1 | 2 | 2 |  |
| user.ROLE | _id_userRec | USER_ | _id_userRec | 20 | 1 | dirección dudosa |
| poFactura.userINFO | _idu_factura | poFACTURA | __idu_poFactura | 8 | 1 |  |
| inv_cat_ | _id_itm | bodegaITM | _id_invITM | 6 | 1 | dirección dudosa |
| BARRIL_ | zSUBpoIDUv19.0active._id_lot | lot.PROD | _id_lot | 5 | 1 |  |
| lot.PROD | _id_lot | lot.INSUMO | _id_lot | 5 | 1 | dirección dudosa |
| satCuenta.userINFO | __id_cuenta|v0.21.2.1 | satCUENTA | __id_cuenta_v0_21_2_1 | 4 | 1 | dirección dudosa |
| BARRIL_ | active_id_venta | ventaITM_ | __id_venta | 3 | 1 |  |
| BARRIL_ | active_id_cliente | VENTA_ | _id_cliente | 3 | 1 |  |
| contEgreso.clITMs | _id_egreso|v0.22.1 | contEGRESO | __id_egreso | 3 | 1 |  |
| lot__lot | _idu_satUnit | inv_presentacion | _idu_sat_unit_contenido | 3 | 1 | dirección dudosa |
| lot_instruct | _id_lot | lot__lot | _id_lot | 3 | 1 | dirección dudosa |
| prov.TAG | _id_proveedor | prov.BANCO | _id_prov | 3 | 1 | dirección dudosa |
| receta.ELAB | _id_receta | lot_plantilla | __id_plantilla | 3 | 1 |  |
| CLIENTE_ | fiscal_RFC | ventaDash.config.CLIENTE | _rfc_cliente_v0_23_1 | 2 | 1 |  |
| asunto.MENSAJE | _idu_asunto_v0_25_1 | ASUNTO_ | __idu_asunto_v0_25_1 | 2 | 1 |  |
| barril.BITACORA | zzzv0.19.0_idu_process | zzzv0.19.0barril.PROCESOS | _idu_proceso | 2 | 1 |  |
| cliente.BANCO | _id_cliente | CLIENTE_ | ___id_cliente | 2 | 1 |  |
| cliente.userINFO | _id_cliente | CLIENTE_ | ___id_cliente | 2 | 1 |  |
| contIngreso.clITMs | _id_ingreso|v0.22.1 | contINGRESO | __id_ingreso | 2 | 1 |  |
| inv_itm_ | _id_invITM | bodegaItm.HIST | _id_invITM | 2 | 1 | dirección dudosa |
| inv_itm_ | _id_invITM | api.googleDriveITM | _F_IDU_invITM_v0_27_1 | 2 | 1 | dirección dudosa |
| inv_presentacion_user_info | __id_presentacion_v0_28_1 | inv_presentacion | __id_presentacion | 2 | 1 | dirección dudosa |
| lot__lot | _id_lot | lot.bitPREP | _id_lot | 2 | 1 | dirección dudosa |
| lot_proceso_user_info | _idu_proceso_v0_28_1 | lot_proceso_cat | __idu_proceso | 2 | 1 |  |
| lot_serie_user_info | _idu_serie_v0_28_1 | lot_serie_cat | __idu_serie_v0_28_1 | 2 | 1 |  |
| prov.BANCO | _id_prov | poFACTURA | _id_prov | 2 | 1 | dirección dudosa |
| prov.TAG | zzzv0.15.0_id_itm | inv_cat_ | _id_itm | 2 | 1 |  |
| prov.userACCESO | zzzv0.22.1_id_repComp | rep.COMP_ | __id_repComp | 2 | 1 |  |
| receta.EVENTO | _id_receta | lot_plantilla | __id_plantilla | 2 | 1 |  |
| rep.COMP_ | _id_userRec | prov.userACCESO | _id_userRec|v0.22.1 | 2 | 1 | dirección dudosa |
| user.ROLE | _id_userRec | rep.COMP_ | _id_userRec | 2 | 1 | dirección dudosa |
| ventaDash.config.BODEGA | _id_bodega_v0_23_1 | BODEGA_ | _id_bodega | 2 | 1 | dirección dudosa |
| ventaDash.config.CLIENTE | _id_cliente_v0_23_1 | CLIENTE_ | ___id_cliente | 2 | 1 |  |
| ventaDash.config.classify1 | _idu_classify1_v0_23_1 | cliente.classify1 | _idu_classify1 | 2 | 1 | dirección dudosa |
| ventaDash.config.classify2 | _idu_classify2_v0_23_1 | cliente.classify2 | _idu_classify2 | 2 | 1 | dirección dudosa |
| ventaDash.config.classify3 | _idu_classify3_v0_23_1 | cliente.classify3 | _idu_classify3 | 2 | 1 | dirección dudosa |
| ventaDash.config.classify4 | _idu_classify4_v0_23_1 | cliente.classify4 | _idu_classify4 | 2 | 1 |  |
| ventaDash.config.repVENT | _id_repVent_v0_23_1 | rep.VENT_ | __id_repVent | 2 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_id_proveedor | prov.BANCO | _id_prov | 2 | 1 |  |
| zzzv0.22.1prov.SALDO | zzzv0.22.1_id_proveedor | prov.BANCO | _id_prov | 2 | 1 |  |
| zzzv0.28.1inv.ITM.satCUENTAS | zzzv0.28.1_id_invITM|v0.21.3.1 | inv_itm_ | _id_invITM | 2 | 1 |  |
| BARRIL_ | active_id_flete | FLETE_ | __id_flete | 1 | 1 |  |
| BARRIL_ | active_idu_poITM_v0_19_0 | poITM | __idu_poITM | 1 | 1 |  |
| CLIENTE_ | zzzv0.25.2_id_bodegaConsignacion | BODEGA_ | _id_clienteConsignacion | 1 | 1 |  |
| CLIENTE_ | _id_bodega_entregaLOCAL | BODEGA_ | _id_bodega | 1 | 1 | dirección dudosa |
| CLIENTE_ | zzzv0.25.2_id_bodegaConsignacion | BODEGA_ | _id_bodega | 1 | 1 |  |
| CLIENTE_ | dest_isBconCita_v0_26_3r | cliente.classify1 | _idu_classify1 | 1 | 1 |  |
| CLIENTE_ | zzzv0.25.4fiscal.isBPuedeTimbrarRemisiones|v0.25.4r | cliente.classify3 | _idu_classify3 | 1 | 1 |  |
| CLIENTE_ | status_CerradoOrPasivoManual_userRecID_v0_25_2 | USER_ | _id_userRec | 1 | 1 |  |
| FLETE_ | enProceso_isB_v0_21_2_1 | inv_cat_ | __id_cat | 1 | 1 |  |
| FLETE_ | enProceso_progreso_v0_21_2_1 | inv_cat_ | __id_cat | 1 | 1 |  |
| PROV_ | zzzv0.18.1_id_repComp|v0.18.1 | rep.COMP_ | __id_repComp | 1 | 1 |  |
| PROV_ | _id_bodegaReceptor_v0_18_1 | BODEGA_ | _id_bodega | 1 | 1 | dirección dudosa |
| USER_ | _id_userRec | FLETE_ | _id_userRec_creado_v0_25_2 | 1 | 1 | dirección dudosa |
| USER_ | _id_userRec | FLETE_ | _id_userRec_desempacado_v0_25_2 | 1 | 1 | dirección dudosa |
| VENTA_ | _id_cfdi_serie_v0_16_0 | api.FACTURA_SERIE | __id_serie | 1 | 1 |  |
| VENTA_ | area_user_facturacion_v_0_28_1r | VENTA_ | cfdi_UUID | 1 | 1 | dirección dudosa |
| VENTA_ | area_user_facturacion_v_0_28_1r | contIngreso.ITMcfdiCancelados | _uuid_cfdiSustituto_v0_18_1 | 1 | 1 |  |
| VENTA_ | cfdi_UUID | contIngreso.ITMcfdiCancelados | _uuid_cfdiSustituto_v0_18_1 | 1 | 1 |  |
| VENTA_ | cfdi_UUID | contIngreso.ITMcfdiCancelados | _uuid_cfdiCancelado_v0_18_1 | 1 | 1 |  |
| VENTA_ | zzzv0.26.2_id_venta_relacionado_04subNEWenOrign_v0_23_1 | VENTA_ | __id_venta | 1 | 1 |  |
| VENTA_ | zzzv0.26.2_id_venta_relacionado_04subORIGenNew_v0_23_1 | VENTA_ | __id_venta | 1 | 1 |  |
| VENTA_ | credit_anular__id_userRec_quienLoAnulo_v0_23_1 | USER_ | _id_userRec | 1 | 1 |  |
| VENTA_ | cfdi_CANCEL_id_userRec|v0_26_1 | USER_ | _id_userRec | 1 | 1 |  |
| VENTA_ | cfdi_CANCEL_UUID_04relacionadoSub_ORIGenNewSUSTITUIDO_v0_26_2 | VENTA_ | cfdi_UUID | 1 | 1 | dirección dudosa |
| VENTA_ | cfdi_CANCEL_UUID_04relacionadoSub_NEWenOrignSUSTITUTO_v0_26_2 | VENTA_ | cfdi_UUID | 1 | 1 | dirección dudosa |
| _0.LABEL | _id_link | BARRIL_ | __idu_barril | 1 | 1 |  |
| _pref.CONT | PROV___id_proveedor_SAT | PROV_ | __id_prov | 1 | 1 |  |
| _pref.CONT_CPsExpidicion | expecicion_cp_v0_27_1 | VENTA_ | clCFDI_CPexpedicion|v0_26_4 | 1 | 1 | dirección dudosa |
| _pref.PROD | _id_bodegaPrefAltaProducto | BODEGA_ | _id_bodega | 1 | 1 | dirección dudosa |
| _pref.PROD | _id_bodegaPrefBajaInsumo | BODEGA_ | _id_bodega | 1 | 1 | dirección dudosa |
| api.googleDriveITM | _F_ID_VENTA_v0_23_1 | VENTA_ | __id_venta | 1 | 1 |  |
| api.googleDriveITM | _F_IDU_poFACTURA_v0_24_1 | poFACTURA | __idu_poFactura | 1 | 1 |  |
| api.googleDriveITM | _F_ID_DEVO_v0_24_1 | DEVO_ | __id_devo_v0_24_1 | 1 | 1 |  |
| api.googleDriveITM | _F_ID_CLIENTE__v0_24_1 | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| api.googleDriveITM | _F_ID_CLIENTEexp_v0_25_2 | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| api_FMbackEndAcceso | _id_userRec | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| api_configReporte | _idu_userRec | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| asunto.MENSAJE | zzzv0.25.1_id_cliente | VENTA_ | _id_cliente | 1 | 1 |  |
| asunto.MENSAJE | _F_id_ingreso | contINGRESO | __id_ingreso | 1 | 1 |  |
| asunto.MENSAJE | _F_idu_googleDriveITM_v0_25_1 | api.googleDriveITM | __idu_docPrimaryKey_v0_23_1 | 1 | 1 |  |
| asunto.USER | _id_userRec_v0_25_1 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| asunto.USER | _idu_asunto_v0_25_1 | CLIENTE_ | _idu_asunto_v0_25_1r | 1 | 1 | dirección dudosa |
| barril.BITACORA | zzzv0.13.0prev.id_cliente | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| barril.BITACORA | active_idu_poItm_v0_19_0 | poITM | __idu_poITM | 1 | 1 |  |
| barril.BITACORA | active_idu_devoITM_v0_24_1 | devoITM | _idu_devoITM_v0_24_1 | 1 | 1 |  |
| calEVENTO | _id_user_Created_v0_21_3_4 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| calEVENTO | _id_user_Assigned_v0_21_3_4 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| cliente.CONTACT | whatApp_HTML_temp_v0_24_5r | contBANCO | _id_banco | 1 | 1 |  |
| cliente.RED | Cliente_ID | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| cliente.status3D | _id_userRec.repVent|v0.25.1 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| contBanco.ITM | zzzv0.22.1_id_proveedor | PROV_ | __id_prov | 1 | 1 |  |
| contBanco.ITM | zzzv0.22.1_id_cliente | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| contBanco.ItmCRED | _id_cliente|v0.22.1 | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| contBanco.ItmCRED | _id_prov|v0.22.1 | PROV_ | __id_prov | 1 | 1 |  |
| contBanco.ItmCRED | _id_banco.transferencia|v0.22.1 | contBANCO | _id_banco | 1 | 1 | dirección dudosa |
| contBanco.ItmCRED | _id_bancoITM.transferencia|v0.22.1 | contBanco.ITM | __id_bancoITM | 1 | 1 |  |
| contBanco.ItmCRED | __id_bancoITMv0.22.1 | contBanco.ITM | __id_bancoITM | 1 | 1 | dirección dudosa |
| contBanco.ItmCRED | _id_venta|v0.22.1 | VENTA_ | __id_venta | 1 | 1 |  |
| contBanco.ItmCRED | _idu_poFactura|v0.22.1 | poFACTURA | __idu_poFactura | 1 | 1 |  |
| contBanco.userACCESO | zzzv0.22.1_id_repComp | rep.COMP_ | __id_repComp | 1 | 1 |  |
| contEGRESO | g.1 | PO_ | zzzv0.9.1stat.Esperando_Pago | 1 | 1 | dirección dudosa |
| contEgreso.clITMs | _relate_idu_poFactura|v0.22.1 | poFactura.PRVSN | __idu_poFactura | 1 | 1 |  |
| contINGRESO | zzzv0.22.1_idu_cuentaRetiro | cliente.BANCO | _idu_clienteBanco | 1 | 1 |  |
| contIngreso.ITMcfdiCancelados | zzzv0.27.1_id_cliente|v0.18.1 | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| contIngreso.ITMcfdiCancelados | zzzv0.27.1_id_cliente|v0.18.1 | VENTA_ | _id_cliente | 1 | 1 |  |
| devoITM | _id_devo_v0_24_1 | contINGRESO | _concil_id_devo|v0.24.1 | 1 | 1 | dirección dudosa |
| inv_cat_ | __id_cat | REPORT_ | __IDU_REPORTtrunco|v0.21.1.2r | 1 | 1 | dirección dudosa |
| inv_cat_ | _id_itm | FleteITM | _id_invITM | 1 | 1 | dirección dudosa |
| inv_itm_ | _id_invITM | _pref.VENTA | _id_invItm_paraReproducirFacturasConSaldo_v0_20_2 | 1 | 1 | dirección dudosa |
| inv_itm_precio | zzzv0.14.0_id_invCATnode | inv_itm_precio | zzzv0.25.4_id_invCat | 1 | 1 | dirección dudosa |
| inv_itm_precio | _id_invITM | devoITM | _id_invItm_v0_24_1 | 1 | 1 | dirección dudosa |
| inv_itm_user_info | constrain._id_bodega|v0.21.1 | BODEGA_ | _id_bodega | 1 | 1 |  |
| inv_itm_user_info | constrain._idu_lotProd|v0.21.1 | lot.PROD | __idu_lotProd | 1 | 1 |  |
| inv_itm_user_info | constrain._idu_poITM|v0.21.1 | poITM | __idu_poITM | 1 | 1 |  |
| inv_presentacion | _id_node_v0_28_1 | inv_presentacion | __id_presentacion | 1 | 1 |  |
| lot.PROD | zzzv0.13.0_id_inv_cat | report.DATA | __sort3.rowNumber | 1 | 1 |  |
| lot.bitCONSUMIBLE | _id_invITM | inv_itm_ | _id_invITM | 1 | 1 | dirección dudosa |
| lot__lot | _id_lot | satCuenta.userINFO | __id_cuenta|v0.21.2.1 | 1 | 1 |  |
| lot__lot | _id_lot | lot.bitCONSUMIBLE | _id_lot | 1 | 1 | dirección dudosa |
| lot__lot | _idu_serie_v0_28_1 | lot_serie_cat | __idu_serie_v0_28_1 | 1 | 1 |  |
| lot_instruct | _id_plantilla_v0_28_1 | lot_plantilla | __id_plantilla | 1 | 1 |  |
| lot_plantilla | zzzv0.13.0_id_inv_cat | inv_cat_ | __id_cat | 1 | 1 |  |
| lot_proceso_cat | _idu_node_v0_28_1 | lot_proceso_cat | __idu_proceso | 1 | 1 |  |
| lot_serie_cat | _idu_node_v0_28_1 | lot_serie_cat | __idu_serie_v0_28_1 | 1 | 1 |  |
| poITM | _idu_poFactura | contEgreso.ITM | _idu_relacionado_PoFactura | 1 | 1 | dirección dudosa |
| poITM | _idu_poFactura | api.googleDriveITM | _F_IDU_poFACTURA_v0_24_1 | 1 | 1 | dirección dudosa |
| poITM | _id_po | poFACTURA | _id_po | 1 | 1 | dirección dudosa |
| poImpuesto.ITM | pago__IDU_formaPago_v0_22_7 | sat.FORMA_PAGO | _idu_FormaPago | 1 | 1 |  |
| prov.TAG | zzzv0.15.0_id_cat1 | inv_cat_ | __id_cat | 1 | 1 |  |
| prov.TAG | zzzv0.15.0_id_cat2 | inv_cat_ | __id_cat | 1 | 1 |  |
| prov.TAG | zzzv0.15.0_id_itm | inv_itm_ | _id_invITM | 1 | 1 |  |
| prov.userINFO | _id_prov | PROV_ | __id_prov | 1 | 1 |  |
| receta.CONSUMIBLE | _id_receta | lot_plantilla | __id_plantilla | 1 | 1 |  |
| receta.CONSUMIBLE | _id_invITM | inv_itm_ | _id_invITM | 1 | 1 | dirección dudosa |
| receta.INSUMOS | _id_inv_ITM | inv_itm_ | _id_invITM | 1 | 1 | dirección dudosa |
| receta.INSUMOS | _id_receta | lot_plantilla | __id_plantilla | 1 | 1 |  |
| receta.PREP | _id_invITM | inv_itm_ | _id_invITM | 1 | 1 | dirección dudosa |
| receta.PREP | _idu_Proceso | lot_proceso_cat | __idu_proceso | 1 | 1 |  |
| rep.COMP_ | _id_userRec | contBanco.userACCESO | _id_userRec_v0_22_1 | 1 | 1 | dirección dudosa |
| rep.PROD_ | _id_bodegaRecibirBarril | BODEGA_ | _id_bodega | 1 | 1 | dirección dudosa |
| rep.contEXT | _id_userRec_v0_21_3_1 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| report_CONFIG | _id_userRec|v_0_26_2 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| sat.CFDI_CANCELMotivos | _idu_clave_v0_18_0 | contIngreso.ITMcfdiCancelados | _idu_satMotivoCancelacion | 1 | 1 | dirección dudosa |
| sat.FORMA_PAGO | _idu_FormaPago | VENTA_ | _idu_cdfi_formaPago | 1 | 1 | dirección dudosa |
| sat.METODO_PAGO | _idu_metodoPago | VENTA_ | _idu_cdfi_metoPago | 1 | 1 | dirección dudosa |
| sat.MONEDA | _idu_tipoMoneda | contBANCO | _idu_moneda | 1 | 1 | dirección dudosa |
| sat.MONEDA | _idu_tipoMoneda | PROV_ | _idu_satMoneda_v0_18_1 | 1 | 1 | dirección dudosa |
| sat.TIPO_RELACION | zzzv0.22.4PO# | zzzv0.9.0compra.INSUMO_PEDIDO | _id_insumo_pedido | 1 | 1 |  |
| sat.UNIT | _idu_satUnit | receta.PREP | _idu_satUnit | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | receta.CONSUMIBLE | _idu_satUnit | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | receta.INSUMOS | _idu_satUnit | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot.bitCONSUMIBLE | _idu_satUNIT | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot.bitINSUMO | _idu_satUNIT | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | lot_plantilla | _idu_satUnit_contenido | 1 | 1 | dirección dudosa |
| sat.UNIT | _idu_satUnit | _pref.PROD | _idu_satUnitCont_v0_21_1 | 1 | 1 | dirección dudosa |
| satCuenta.PERIODO | __id_periodo_bit | satCuenta.HIST | __id_periodo_v0_21_2_1r | 1 | 1 | dirección dudosa |
| user.ROLE | _id_userRec | rep.VENT_ | _id_userRec | 1 | 1 | dirección dudosa |
| user.ROLE | _id_userRec | rep.PROD_ | _id_empleado | 1 | 1 | dirección dudosa |
| user.ROLE | _id_userRec | rep.ALMACEN | _id_userRec | 1 | 1 | dirección dudosa |
| user.ROLE | _id_userRec | rep.COBRANZA | _id_userRec | 1 | 1 | dirección dudosa |
| ventaDash.config.BODEGA | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.CLIENTE | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.classify1 | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.classify2 | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.classify3 | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.classify4 | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaDash.config.repVENT | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 1 | 1 | dirección dudosa |
| ventaITM.masFrequent | zzzv0.26.1_id_invCat|v0.23.1 | inv_cat_ | __id_cat | 1 | 1 |  |
| ventaITM_ | _id_satClavePS_v0_18_1 | sat.PS | _id_clavePS | 1 | 1 | dirección dudosa |
| zzzv0.11.1Insumos_Catalog_Items | Category | zzzv0.11.1Insumos_Catalog_Viewer | Category | 1 | 1 |  |
| zzzv0.19.0barril.PROCESOS | _idu_proceso | satCuenta.userINFO | __idu_user|v0.21.2.1 | 1 | 1 |  |
| zzzv0.19.0barril.PROCESOS | _id_barril | BARRIL_ | __idu_barril | 1 | 1 |  |
| zzzv0.20.0inv.PREF | id_inv_itm.ieps | inv_itm_ | _id_invITM | 1 | 1 |  |
| zzzv0.20.0inv.PREF | id_inv_itm.iva | inv_itm_ | _id_invITM | 1 | 1 |  |
| zzzv0.20.0inv.PREF | id_inv_itm.isr | inv_itm_ | _id_invITM | 1 | 1 |  |
| zzzv0.22.1cliente.PAGO | zzzv0.22.1_id_cliente | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| zzzv0.22.1cliente.PAGO | zzzv0.22.1_id_cliente | cliente.BANCO | _id_cliente | 1 | 1 |  |
| zzzv0.22.1cliente.PAGO | zzzv0.22.1_idu_ingreso_itm | contIngreso.ITM | __idu_ingreso_itm | 1 | 1 |  |
| zzzv0.22.1cliente.PAGO | zzzv0.22.1_id_ingreso | contINGRESO | __id_ingreso | 1 | 1 |  |
| zzzv0.22.1cliente.SALDO | zzzv0.22.1_id_cliente | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| zzzv0.22.1cliente.SALDO | zzzv0.22.1_id_venta | VENTA_ | __id_venta | 1 | 1 |  |
| zzzv0.22.1cliente.SALDO | zzzv0.22.1_id_ingreso | contINGRESO | __id_ingreso | 1 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_id_proveedor | PROV_ | __id_prov | 1 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_id_egreso | contEGRESO | __id_egreso | 1 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_id_ingreso | contINGRESO | __id_ingreso | 1 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_idu_egreso_itm | contEgreso.ITM | __idu_egreso_itm | 1 | 1 |  |
| zzzv0.22.1prov.PAGO | zzzv0.22.1_idu_ingreso_itm | contIngreso.ITM | __idu_ingreso_itm | 1 | 1 |  |
| zzzv0.22.1prov.SALDO | zzzv0.22.1_id_proveedor | PROV_ | __id_prov | 1 | 1 |  |
| zzzv0.22.1prov.SALDO | zzzv0.22.1_idu_factura | poFACTURA | __idu_poFactura | 1 | 1 |  |
| zzzv0.22.1prov.SALDO | zzzv0.22.1_id_egreso | contEGRESO | __id_egreso | 1 | 1 |  |
| zzzv0.23.1cliente.TAG | _id_cliente | CLIENTE_ | ___id_cliente | 1 | 1 |  |
| zzzv0.23.1cliente.TAG | zzzv0.15.0_id_cat1 | inv_cat_ | __id_cat | 1 | 1 |  |
| zzzv0.23.1cliente.TAG | zzzv0.15.0_id_cat2 | inv_cat_ | __id_cat | 1 | 1 |  |
| zzzv0.23.1cliente.TAG | zzzv0.15.0_id_itm | inv_cat_ | _id_itm | 1 | 1 |  |
| zzzv0.23.1cliente.TAG | _id_cliente | VENTA_ | _id_cliente | 1 | 1 | dirección dudosa |
| zzzv0.24.1api.googleDRIVE | zzzv0.24.1_IDU_userName|v0.23.1 | user.statusINFO | _idu_user|v0.22.1 | 1 | 1 |  |
| zzzv0.24.1api.googleDRIVE | zzzv0.24.1_IDU_userName|v0.23.1 | USER_ | _idu_user_name | 1 | 1 |  |
| zzzv0.25.1rep.Comp.AVISO | _id_repComp|v0.18.1 | rep.COMP_ | __id_repComp | 1 | 1 |  |
| zzzv0.25.1rep.Comp.AVISO | _id_userRecEnvio|v0.18.1 | USER_ | _id_userRec | 1 | 1 | dirección dudosa |
| zzzv0.25.1rep.Comp.AVISO | _idu_factura|v0.18.1 | poFACTURA | __idu_poFactura | 1 | 1 |  |
| zzzv0.26.1poITM.CLsatCUENTAS | zzzv0.26.1_id_satCUENTAnode|v0.21.3.2 | satCUENTA | __id_cuenta_v0_21_2_1 | 1 | 1 |  |
| zzzv0.26.1ventaITM.satCUENTAS | zzzv0.26.1_idu_ventaITM|v0.21.3.2 | ventaITM_ | __idu_ventaITM | 1 | 1 |  |
| zzzv0.9.1compra.PO_INCR | zzzPO# | zzzv0.9.0compra.INSUMO_PEDIDO | _id_insumo_pedido | 1 | 1 |  |
| zzzv0.9.1compra.PO_INCR | _id_po | PO_ | __id_po | 1 | 1 |  |
| zzzv0.9.1compra.PO_INCR | _id_inv_itm | inv_itm_ | _id_invITM | 1 | 1 | dirección dudosa |
| ventaDash.resultDISPLAY | _idu_user_v0_23_1 | ventaDASH | _idu_user|v0.23.1 | 15 | 0 | dirección dudosa |
| calEVENTO | _id_u_foreignRecEvento | lot.bitEVENTO | __idu_eventoITM_deRecetaNoUnico | 9 | 0 |  |
| lot.bitEVENTO | _id_lot | calEVENTO | _idu_forgeignRec | 9 | 0 | dirección dudosa |
| lot.PROD | _id_presentacion | BARRIL_ | _id_presentacion | 6 | 0 | dirección dudosa |
| contBanco.userACCESO | _id_banco | contBanco.ITM | _id_banco | 5 | 0 | dirección dudosa |
| poFactura.userINFO | _idu_factura | poFactura.PRVSN | __idu_poFactura | 5 | 0 |  |
| ventaDASH | col.1|v0.23.2 | ventaDash.resultDISPLAY | _id_column_v0_23_1 | 5 | 0 |  |
| ventaDASH | col.2|v0.23.2 | ventaDash.resultDISPLAY | _id_column_v0_23_1 | 5 | 0 |  |
| ventaDASH | col.3|v0.23.2 | ventaDash.resultDISPLAY | _id_column_v0_23_1 | 5 | 0 |  |
| lot_plantilla | zzzv0_28_0is.0 | lot__lot | isB_ProductosCompleto | 4 | 0 | dirección dudosa |
| report.CAT | Cat#2 | PO_ | zzzv0.9Cat2 | 4 | 0 | dirección dudosa |
| ventaITM_ | _idu_priceListITM | inv_itm_precio | _idu_price | 4 | 0 | dirección dudosa |
| ventaITM_ | _id_invITM | inv_itm_precio | _id_invITM | 4 | 0 | dirección dudosa |
| poFACTURA | _id_prov | contEGRESO | _concil_id_prov | 3 | 0 | dirección dudosa |
| prov.userACCESO | _id_prov | poFACTURA | _id_prov | 3 | 0 | dirección dudosa |
| ventaDASH | row.dia|v0.23.2 | ventaDash.resultDISPLAY | _idu_row_periodo_v0_23_1 | 3 | 0 |  |
| ventaDASH | row.sem|v0.23.2 | ventaDash.resultDISPLAY | _idu_row_periodo_v0_23_1 | 3 | 0 |  |
| ventaDASH | row.mes|v0.23.2 | ventaDash.resultDISPLAY | _idu_row_periodo_v0_23_1 | 3 | 0 |  |
| ventaDASH | row.tri|v0.23.2 | ventaDash.resultDISPLAY | _idu_row_periodo_v0_23_1 | 3 | 0 |  |
| ventaDASH | row.ano|v0.23.2 | ventaDash.resultDISPLAY | _idu_row_periodo_v0_23_1 | 3 | 0 |  |
| REPORT_ | __IDU_REPORTtrunco|v0.21.1.2r | report.DATA | ___IDU_report | 2 | 0 |  |
| asunto.TASK | _idu_asunto_v0_25_1 | asunto.MENSAJE | _idu_asunto_v0_25_1 | 2 | 0 | dirección dudosa |
| barril.BITACORA | bitOnly_id_lot_prodTerminado | BARRIL_ | zSUBpoIDUv19.0active._id_lot | 2 | 0 | dirección dudosa |
| barril.BITACORA | active_id_venta | devoITM | _id_venta_v0_24_1 | 2 | 0 |  |
| bodegaITM | _id_bodega | VENTA_ | _id_bodega | 2 | 0 | dirección dudosa |
| contEgreso.userINFO | _id_egreso|v0.22.1 | contEGRESO | __id_egreso | 2 | 0 |  |
| contINGRESO | zzzv0.22.1_link.Facturado | VENTA_ | cfdi_isFacturado_Pendiente | 2 | 0 | dirección dudosa |
| contINGRESO | _concil_id_cliente | VENTA_ | _id_cliente | 2 | 0 | dirección dudosa |
| contINGRESO | _concil_id_prov | contEGRESO | _concil_id_prov | 2 | 0 | dirección dudosa |
| devoITM | _idu_barril_v0_24_1 | barril.BITACORA | _idu_barril | 2 | 0 | dirección dudosa |
| inv_itm_precio | _id_invITM | inv_cat_ | _id_itm | 2 | 0 | dirección dudosa |
| lot.PROD | _id_presentacion | inv_itm_ | _id_presentacion | 2 | 0 | dirección dudosa |
| lot__lot | z_id_receta | lot_plantilla | __id_plantilla | 2 | 0 |  |
| lot_plantilla | zzzv0.13.0_id_batch | lot__lot | isB_ProductosEnBitacoraSinDarAlta_v0_21_1r | 2 | 0 | dirección dudosa |
| lot_plantilla | zzzv0.13.0_id_batch | lot__lot | _id_lot | 2 | 0 |  |
| lot_plantilla_user_info | zzzv0.15.0_id_cat2 | lot_plantilla | zzzv0.15.0_idu_Cat2marca | 2 | 0 | dirección dudosa |
| prov.userINFO | _id_prov | poFACTURA | _id_prov | 2 | 0 | dirección dudosa |
| rep.VENT.userINFO | _id_repVent|v0.25.1 | rep.VENT_ | __id_repVent | 2 | 0 |  |
| report.CAT | Cat#3 | PO_ | zzzv0.9Cat3 | 2 | 0 | dirección dudosa |
| sat.UNIT.userINFO | _idu_satUnit | sat.UNIT | _idu_satUnit | 2 | 0 | dirección dudosa |
| ventaITM_ | tasa_comision_v0_23_1r | lot.PROD | _id_lot | 2 | 0 |  |
| BARRIL_ | zzzv0.19.0recogerSelect.isB | VENTA_ | _Link_1 | 1 | 0 |  |
| PO_ | zzzv0.14.0_id_proveedor | poFACTURA | _id_prov | 1 | 0 |  |
| VENTA_ | cfdi_isFacturado_Pendiente | CLIENTE_ | g.isFACTURADO | 1 | 0 | dirección dudosa |
| VENTA_ | cfdi_isFacturado_Pendiente | VENTA_ | _Link_Facturado | 1 | 0 |  |
| VENTA_ | saldo_FechaLimitePago | CLIENTE_ | g.fechaHoy | 1 | 0 | dirección dudosa |
| api.googleDriveITM | data_isBinvITMphoto | inv_itm_ | _id_invITM | 1 | 0 |  |
| api.googleDriveITM | data_isBinvITMphoto | ventaITM_ | _id_invITM | 1 | 0 |  |
| asunto.TASK | zzzv0.25.1_id_cliente | VENTA_ | _id_cliente | 1 | 0 |  |
| asunto.USER | _idu_asunto_v0_25_1 | asunto.MENSAJE | _idu_asunto_v0_25_1 | 1 | 0 | dirección dudosa |
| asunto.userINFO | _idu_asunto|v0.25.1 | ASUNTO_ | __idu_asunto_v0_25_1 | 1 | 0 |  |
| barril.BITACORA | bitOnly_id_lot_prodTerminado | lot.bitPRODUCT | _id_lot | 1 | 0 |  |
| barril.BITACORA | active_linkReal | barril.BITACORA | is_Real_Bitacora | 1 | 0 | dirección dudosa |
| barril.BITACORA | is_Real_Bitacora | BARRIL_ | zzzv0.14.0active.linkLotBitacora | 1 | 0 | dirección dudosa |
| barril.BITACORA | zzzv0.19.0is.vacio|lleno|otraDB|conCliente|perdido|rutaCliente|rutaBodega|transferencia | BARRIL_ | zDEPv0.19.0is.vacio|lleno|otraDB|conCliente|perdido|rutaCliente|rutaBodega|transferencia | 1 | 0 | dirección dudosa |
| barril.BITACORA | is_Real_Bitacora | BARRIL_ | zzzv0.19.0active.lotReal|Bitacora | 1 | 0 | dirección dudosa |
| barril.BITACORA | active_linkBitacora | barril.BITACORA | is_Real_Bitacora | 1 | 0 | dirección dudosa |
| barril.BITACORA | active_id_invItmID_v0_19_0 | lot.bitPREP | _id_invITM | 1 | 0 |  |
| barril.BITACORA | bitOnly_id_lot_insumo_v0_19_0 | lot.bitPREP | _id_lot | 1 | 0 |  |
| barril.BITACORA | bitOnly_id_lot_insumo_v0_19_0 | lot_instruct | _id_lot | 1 | 0 |  |
| barril.BITACORA | active_id_invItmID_v0_19_0 | lot_instruct | _id_invITM | 1 | 0 |  |
| barril.BITACORA | active_id_invItmID_v0_19_0 | lot.bitEVENTO | _id_invITM | 1 | 0 |  |
| barril.BITACORA | bitOnly_id_lot_insumo_v0_19_0 | lot.bitEVENTO | _id_lot | 1 | 0 |  |
| barril.BITACORA | bitOnly_id_lot_insumo_v0_19_0 | lot__lot | _id_lot | 1 | 0 |  |
| barril.BITACORA | active_id_venta | ventaITM_ | __id_venta | 1 | 0 |  |
| barril.userINFO|v0.19.0 | _idu_barril|v0.19.0 | BARRIL_ | __idu_barril | 1 | 0 |  |
| calEvento.userINFO | _IDU_Evento|v0.21.3.4 | calEVENTO | _idu_calEvento | 1 | 0 | dirección dudosa |
| cliente.CONTACT | whatApp_HTML_temp_v0_24_5r | contBANCO | _id_node_v0_17_0 | 1 | 0 |  |
| cliente.CONTACT | _id_cliente | VENTA_ | _id_cliente | 1 | 0 | dirección dudosa |
| cliente.SELECT | _id_empleado | CLIENTE_ | ___id_cliente | 1 | 0 |  |
| cliente.SELECT | _id_cliente | CLIENTE_ | ___id_cliente | 1 | 0 |  |
| cliente.contact.userINFO | _idu_clienteContact | cliente.CONTACT | _idu_contacto | 1 | 0 | dirección dudosa |
| contBanco.ITM | zzzv0.22.1_id_proveedor | prov.userACCESO | _id_prov | 1 | 0 |  |
| contBanco.ItmCRED | _id_banco|v0.22.1 | contBANCO | _id_banco | 1 | 0 | dirección dudosa |
| contBanco.userINFO | _id_banco|v0.17.0 | contBANCO | _id_banco | 1 | 0 | dirección dudosa |
| contEgreso.userINFO | _id_egreso|v0.22.1 | contEgreso.clITMs | _id_egreso|v0.22.1 | 1 | 0 | dirección dudosa |
| contEgreso.userINFO | _idu_user|v0.22.1 | contEgreso.clITMs | _idu_user|v0.22.1 | 1 | 0 | dirección dudosa |
| contINGRESO | cfdiNotaCredOrCargo_SerieFolio_v0_20_2r | VENTA_ | saldo_isPendiente_Cobrado_NoCobrar_Cancelado | 1 | 0 | dirección dudosa |
| contINGRESO | _concil_id_cliente | cliente.CONTACT | _id_cliente | 1 | 0 | dirección dudosa |
| devo.userINFO | _id_devo | DEVO_ | __id_devo_v0_24_1 | 1 | 0 |  |
| devoITM | _id_venta_v0_24_1 | ventaITM_ | __id_venta | 1 | 0 |  |
| inv_itm_precio | _idu_price | VENTA_ | _idu_price | 1 | 0 | dirección dudosa |
| inv_itm_precio | zzzv0.25.4_id_invCat | inv_cat_ | _id_node | 1 | 0 |  |
| inv_itm_user_info | _id_invITM|v0.21.1 | inv_itm_ | _id_invITM | 1 | 0 | dirección dudosa |
| lot.INSUMO | zzzv0.9.1_id_po | poITM | _id_po | 1 | 0 |  |
| lot.PROD | secret_link_envaseLLENO | BARRIL_ | zDEPv0.19.0is.vacio|lleno|otraDB|conCliente|perdido|rutaCliente|rutaBodega|transferencia | 1 | 0 | dirección dudosa |
| lot.PROD | secret_link_envase_otraDB | BARRIL_ | zDEPv0.19.0is.vacio|lleno|otraDB|conCliente|perdido|rutaCliente|rutaBodega|transferencia | 1 | 0 | dirección dudosa |
| lot.bitEVENTO | _idu_eventoITM_queFueSustituido | lot.bitEVENTO | __idu_eventoITM_deRecetaNoUnico | 1 | 0 |  |
| lot.bitPREP | _idu_prepITM_queFueSustituido | lot.bitPREP | __idu_prepITM_deRecetaNoUnico | 1 | 0 |  |
| lot.bitPRODUCT | _id_presentacion | barril.BITACORA | _id_presentacion | 1 | 0 | dirección dudosa |
| lot.bitPRODUCT | _id_presentacion | lot.PROD | _id_presentacion | 1 | 0 | dirección dudosa |
| lot.bitPRODUCT | _id_lot | lot.PROD | _id_lot | 1 | 0 | dirección dudosa |
| lot__lot | _id_bodegaAlta_v0_18_3 | bodegaITM | _id_bodega | 1 | 0 | dirección dudosa |
| lot_instruct | _idu_pasoITM_queFueSustituido | lot_instruct | __idu_pasoITM_deRecetaNoUnico | 1 | 0 |  |
| lot_plantilla | zzzv0.13.0_id_inv_cat | lot__lot | yield_real_percentDeEsperado_v0_22_1r | 1 | 0 | dirección dudosa |
| lot_plantilla_user_info | zzzv0.15.0_id_cat3 | lot_plantilla | zzzv0.15.0_idu_Cat3producto | 1 | 0 | dirección dudosa |
| lot_plantilla_user_info | _id_plantilla | lot_plantilla | __id_plantilla | 1 | 0 |  |
| poFACTURA | _id_banco_v0_20_0 | contBanco.userACCESO | _id_banco | 1 | 0 | dirección dudosa |
| poFactura.PRVSN | _id_banco_v0_18_1 | poFACTURA | _id_banco_v0_20_0 | 1 | 0 | dirección dudosa |
| poFactura.PRVSN.userINFO | _idu_poFactura.PRVSN|v0.22.1 | poFactura.PRVSN | _idu_poFacturaPRVSN_v0_18_1 | 1 | 0 | dirección dudosa |
| poFactura.userINFO | _idu_factura | inv_itm_ | _id_invITM | 1 | 0 | dirección dudosa |
| poITM | _id_invITM | lot.INSUMO | _id_invITM | 1 | 0 | dirección dudosa |
| poITM | z?zv0.21.3.2is.Entregado|Pendiente | inv_itm_ | z?v0.21.3.2isT.Entregado | 1 | 0 | dirección dudosa |
| prov.TAG | _id_cat | inv_cat_ | _id_node | 1 | 0 | dirección dudosa |
| prov.TAG | _id_proveedor | poFACTURA | _id_prov | 1 | 0 | dirección dudosa |
| prov.userACCESO | zzzv0.22.1_id_repComp | poFACTURA | _id_repComp_v0_18_1 | 1 | 0 |  |
| prov.userACCESO | _id_prov | contBanco.ItmCRED | _id_prov|v0.22.1 | 1 | 0 | dirección dudosa |
| prov.userACCESO | _id_prov | contEGRESO | _concil_id_prov | 1 | 0 | dirección dudosa |
| prov.userACCESO | _id_prov | contINGRESO | _concil_id_prov | 1 | 0 | dirección dudosa |
| receta.PREP | _id_receta | lot_plantilla | __id_plantilla | 1 | 0 |  |
| rep.Cobranza.userINFO | _id_repCobranza|v0.25.1 | rep.COBRANZA | _id_repCobranza | 1 | 0 | dirección dudosa |
| report.userINFO | zzzv0.22.5_report.PeriodEnTexto|v0.21.1.2r | contEGRESO | zzzv0.15.1stat.Applicado | 1 | 0 | dirección dudosa |
| report.userINFO | __IDU_reportSubType|v0.21.1.2r | REPORT_ | __IDU_REPORTtrunco|v0.21.1.2r | 1 | 0 | dirección dudosa |
| report.userINFO | __IDU_USER|v0.21.1.2r | report.DATA | ___IDU_User | 1 | 0 |  |
| report.userINFO | __IDU_reportSubType|v0.21.1.2r | report.DATA | ___IDU_report | 1 | 0 |  |
| satCuenta.HIST | g._ID_PERIODOprev|v0.21.2.1r | satCuenta.HIST | __id_periodo_v0_21_2_1r | 1 | 0 |  |
| satCuenta.ITM | __id_cuenta_v0_21_2_1 | satCUENTA | __id_cuenta_v0_21_2_1 | 1 | 0 | dirección dudosa |
| user.userRecListINFO | _id_userRec | USER_ | _id_userRec | 1 | 0 | dirección dudosa |
| venta.userINFO | _id_venta | VENTA_ | __id_venta | 1 | 0 |  |
| ventaITM.userINFO | _idu_ventaITM|v0.24.1 | ventaITM_ | __idu_ventaITM | 1 | 0 |  |
| ventaITM_ | _idu_barril | barril.BITACORA | _idu_barril | 1 | 0 | dirección dudosa |
| ventaITM_ | _id_invITM | devoITM | _id_invItm_v0_24_1 | 1 | 0 | dirección dudosa |
| ventaITM_ | _id_invITM | api.googleDriveITM | _F_IDU_invITM_v0_27_1 | 1 | 0 | dirección dudosa |
| zzzv0.19.0barril.PROCESOS | _id_barril | barril.BITACORA | _idu_barril | 1 | 0 | dirección dudosa |
| zzzv0.23.1cliente.TAG | _id_invCAT | inv_cat_user_info | _id_inv_cat | 1 | 0 | dirección dudosa |
| zzzv0.25.4inv.CAT.userINFOprecios | zzzv0.25.4_id_inv_cat | inv_itm_precio | zzzv0.25.4_id_invCat | 1 | 0 | dirección dudosa |
| zzzv0.25.4inv.CAT.userINFOprecios | zzzv0.25.4_idu_price | inv_itm_precio | _idu_price | 1 | 0 |  |
| zzzv0.25.4inv.CAT.userINFOprecios | zzzv0.25.4_id_inv_cat | inv_cat_ | __id_cat | 1 | 0 |  |
| zzzv0.28.1inv.ITM.satCUENTAS | zzzv0.28.1_id_invCAT|v0.21.3.1 | ventaITM_ | zzzv0.26.1_id_invCAT | 1 | 0 | dirección dudosa |
| zzzv0.28.1inv.ITM.satCUENTAS | zzzv0.28.1_id_invITM|v0.21.3.1 | ventaITM_ | _id_invITM | 1 | 0 |  |
