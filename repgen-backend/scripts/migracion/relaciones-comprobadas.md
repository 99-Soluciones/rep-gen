# Llaves foráneas candidatas, comprobadas contra los datos

Generado por comprobar-relaciones.py. n / d: valores no vacíos / distintos.

| a | b | a: n / d | b: n / d | a sin b | b sin a | Relaciones como único criterio | Veredicto |
|---|---|---|---|---|---|---|---|
| inv_itm.idu_satunituso | sat_unit.idu_satunit | 1366 / 9 | 2418 / 2418 | 0 | 2409 | 54 | padre b, sin huérfanos |
| lot_prod.id_lot | lot_lot.id_lot | 3338 / 2493 | 2547 / 2547 | 0 | 54 | 50 | padre b, sin huérfanos |
| lot_plantilla.id_plantilla | lot_lot.id_plantilla | 409 / 409 | 2547 / 215 | 194 | 0 | 44 | padre a, sin huérfanos |
| user.id_userrec | rep_vent.id_userrec | 33 / 33 | 25 / 25 | 8 | 0 | 42 | uno a uno con huérfanos |
| contbanco.id_banco | contbanco_itm.id_banco | 31 / 31 | 27406 / 25 | 7 | 6375 | 34 | padre a, 6375 huérfanos |
| inv_presentacion.id_presentacion | inv_itm.id_presentacion | 58 / 58 | 261 / 31 | 27 | 0 | 27 | padre a, sin huérfanos |
| pofactura.idu_pofactura | poitm.idu_pofactura | 10714 / 10714 | 16420 / 10709 | 6 | 1 | 25 | padre a, 1 huérfanos |
| user.id_userrec | rep_cobranza.id_userrec | 33 / 33 | 9 / 9 | 24 | 0 | 25 | uno a uno con huérfanos |
| cliente_classify4.idu_classify4 | cliente.idu_classify4 | 16 / 16 | 743 / 16 | 0 | 0 | 23 | padre a, sin huérfanos |
| cliente.idu_classify1 | cliente_classify1.idu_classify1 | 1190 / 17 | 17 / 17 | 0 | 0 | 23 | padre b, sin huérfanos |
| cliente.idu_classify2 | cliente_classify2.idu_classify2 | 279 / 30 | 30 / 30 | 0 | 0 | 23 | padre b, sin huérfanos |
| cliente.idu_classify3 | cliente_classify3.idu_classify3 | 290 / 6 | 4 / 4 | 2 | 0 | 23 | padre b, 2 huérfanos |
| cliente.id_cliente | venta.id_cliente | 1273 / 1273 | 17430 / 888 | 385 | 0 | 21 | padre a, sin huérfanos |
| prov.id_prov | pofactura.id_prov | 398 / 398 | 10714 / 338 | 61 | 2 | 21 | padre a, 2 huérfanos |
| user.id_userrec | rep_comp.id_userrec | 33 / 33 | 26 / 26 | 7 | 0 | 21 | uno a uno con huérfanos |
| inv_cat.id_cat | inv_cat.id_node | 2018 / 2018 | 2018 / 365 | 1654 | 19 | 20 | padre a, 19 huérfanos |
| inv_itm.idu_satunitcont | sat_unit.idu_satunit | 1349 / 10 | 2418 / 2418 | 0 | 2408 | 19 | padre b, sin huérfanos |
| user.id_userrec | asunto_mensaje.id_userrec_v0_25_1 | 33 / 33 | 31788 / 23 | 10 | 0 | 18 | padre a, sin huérfanos |
| contbanco_itm.id_bancoitm | contingreso.id_bancoitm_v0_22_0_1 | 27407 / 27406 | 19887 / 18796 | 8610 | 0 | 18 | ningún lado es único: no es llave foránea |
| contbanco_itm.id_bancoitm | contegreso.id_bancoitm_v0_22_1 | 27407 / 27406 | 8344 / 8342 | 19065 | 0 | 17 | ningún lado es único: no es llave foránea |
| inv_cat.id_itm | inv_itm.id_invitm | 1649 / 1382 | 1366 / 1366 | 20 | 4 | 16 | padre b, 20 huérfanos |
| venta.id_venta | ventaitm.id_venta | 17431 / 17431 | 59265 / 17428 | 3 | 0 | 15 | padre a, sin huérfanos |
| inv_itm.id_invitm | poitm.id_invitm | 1366 / 1366 | 16420 / 1010 | 356 | 0 | 14 | padre a, sin huérfanos |
| rep_vent.id_repvent | cliente.id_repvent | 25 / 25 | 782 / 19 | 6 | 0 | 14 | padre a, sin huérfanos |
| contegreso.id_egreso | contegreso_itm.id_egreso | 8344 / 8344 | 11405 / 6661 | 1683 | 0 | 14 | padre a, sin huérfanos |
| inv_itm.id_invitm | lot_bitevento.id_invitm | 1366 / 1366 | 5653 / 4 | 1363 | 5557 | 14 | padre a, 5557 huérfanos |
| inv_presentacion.id_presentacion | barril.id_presentacion | 58 / 58 | 2051 / 13 | 45 | 0 | 13 | padre a, sin huérfanos |
| bodega.id_bodega | bodegaitm.id_bodega | 28 / 28 | 945 / 16 | 12 | 0 | 13 | padre a, sin huérfanos |
| inv_itm.idu_classify1_v0_20_0 | inv_itm_class1.idu_classify1_v0_20_0 | 415 / 18 | 19 / 19 | 0 | 1 | 13 | padre b, sin huérfanos |
| inv_itm.idu_classify3_v0_20_0 | inv_itm_class3.idu_classify3_v0_20_0 | 782 / 13 | 13 / 13 | 0 | 0 | 13 | padre b, sin huérfanos |
| inv_price_list.idu_price | cliente.idu_price | 31 / 31 | 1149 / 20 | 13 | 2 | 12 | padre a, 2 huérfanos |
| bodega.id_bodega | flete.id_bodegadestino | 28 / 28 | 1282 / 22 | 6 | 0 | 12 | padre a, sin huérfanos |
| bodega.id_bodega | flete.id_bodegaorigen | 28 / 28 | 1282 / 18 | 10 | 0 | 12 | padre a, sin huérfanos |
| inv_itm.idu_classify2_v0_20_0 | inv_itm_class2.idu_classify2_v0_20_0 | 176 / 23 | 23 / 23 | 0 | 0 | 12 | padre b, sin huérfanos |
| inv_itm.idu_classify4_v0_20_0 | inv_itm_class4.idu_classify4_v0_20_0 | 746 / 54 | 55 / 55 | 0 | 1 | 12 | padre b, sin huérfanos |
| lot_prod.idu_lotprod | bodegaitm.idu_lotprod | 3338 / 3338 | 165 / 119 | 3219 | 0 | 11 | padre a, sin huérfanos |
| rep_comp.id_repcomp | pofactura.id_repcomp_v0_18_1 | 26 / 26 | 10602 / 23 | 3 | 0 | 10 | padre a, sin huérfanos |
| contingreso.id_ingreso | contingreso_itm.id_ingreso | 19887 / 19887 | 20737 / 18178 | 1709 | 0 | 10 | padre a, sin huérfanos |
| inv_itm.id_invitm | ventaitm.id_invitm | 1366 / 1366 | 59265 / 423 | 944 | 2 | 10 | padre a, 2 huérfanos |
| barril.idu_barril | barril_bitacora.idu_barril | 2051 / 2051 | 145493 / 2061 | 0 | 10 | 9 | padre a, 10 huérfanos |
| po.id_po | pofactura.id_po | 9928 / 9928 | 10714 / 9929 | 0 | 2 | 9 | padre a, 2 huérfanos |
| pofactura.idu_pofactura | pofactura_prvsn.idu_pofactura | 10714 / 10714 | 0 / 0 | 10714 | 0 | 9 | sin datos |
| poitm.idu_poitm | bodegaitm.idu_poitm | 16420 / 16420 | 780 / 728 | 15693 | 1 | 9 | padre a, 1 huérfanos |
| pofactura.idu_pofactura | contegreso_itm.idu_relacionado_pofactura | 10714 / 10714 | 11318 / 10298 | 416 | 0 | 9 | padre a, sin huérfanos |
| venta.id_venta | contingreso_itm.id_relacionado_venta | 17431 / 17431 | 20644 / 16732 | 702 | 3 | 9 | padre a, 3 huérfanos |
| calevento.idu_forgeignrec | lot_lot.id_lot | 5655 / 1062 | 2547 / 2547 | 2 | 1486 | 9 | padre b, 2 huérfanos |
| contbanco_itm.idu_formapago_v0_22_1 | sat_forma_pago.idu_formapago | 27406 / 7 | 22 / 22 | 0 | 15 | 9 | padre b, sin huérfanos |
| lot_prod.idu_lotprod | ventaitm.idu_lotprod | 3338 / 3338 | 42803 / 3102 | 236 | 0 | 9 | padre a, sin huérfanos |
| lot_insumo.id_lot | lot_lot.id_lot | 24633 / 2401 | 2547 / 2547 | 0 | 146 | 8 | padre b, sin huérfanos |
| flete.id_flete | fleteitm.id_flete | 1282 / 1282 | 29463 / 1280 | 2 | 0 | 8 | padre a, sin huérfanos |
| bodega.id_bodega | pofactura.id_bodegareceptor | 28 / 28 | 1262 / 21 | 7 | 0 | 8 | padre a, sin huérfanos |
| inv_presentacion.idu_sat_unit_contenido | sat_unit.idu_satunit | 48 / 3 | 2418 / 2418 | 0 | 2415 | 8 | padre b, sin huérfanos |
| poitm.idu_poitm | ventaitm.idu_poitm | 16420 / 16420 | 10313 / 494 | 15928 | 2 | 8 | padre a, 2 huérfanos |
| user.id_userrec | asunto_task.id_userrec_receptor_v0_25_1 | 33 / 33 | 10271 / 20 | 13 | 0 | 7 | padre a, sin huérfanos |
| user.id_userrec | asunto_task.id_userrec_emisor_v0_25_1 | 33 / 33 | 406 / 12 | 21 | 0 | 7 | padre a, sin huérfanos |
| po.id_po | poitm.id_po | 9928 / 9928 | 16420 / 9925 | 4 | 2 | 7 | padre a, 2 huérfanos |
| prov_grupo.idu_provgrupo_v0_21_3_5 | prov.idu_grupo_v0_21_3_5 | 0 / 0 | 0 / 0 | 0 | 0 | 7 | sin datos |
| bodega.id_bodega | venta.id_bodega | 28 / 28 | 15983 / 23 | 6 | 113 | 7 | padre a, 113 huérfanos |
| user.id_userrec | api_googledriveitm.id_userrec_creado_v0_23_1 | 33 / 33 | 13317 / 21 | 12 | 0 | 7 | padre a, sin huérfanos |
| cliente.id_cliente | contingreso.concil_id_cliente | 1273 / 1273 | 18145 / 866 | 407 | 0 | 7 | padre a, sin huérfanos |
| inv_itm.id_satclaveps | sat_ps.id_claveps | 560 / 50 | 52501 / 52501 | 13 | 52452 | 7 | padre b, 13 huérfanos |
| venta.id_venta | devo.id_ventarelate_v0_24_1 | 17431 / 17431 | 4 / 4 | 17427 | 0 | 6 | uno a uno con huérfanos |
| contbanco.id_banco | contbanco.id_node_v0_17_0 | 31 / 31 | 31 / 6 | 26 | 3 | 6 | padre a, 3 huérfanos |
| po.id_po | contegreso_itm.id_po_impuestos | 9928 / 9928 | 11366 / 49 | 9881 | 85 | 6 | padre a, 85 huérfanos |
| contbanco.id_banco | pofactura.id_banco_v0_20_0 | 31 / 31 | 10578 / 20 | 11 | 0 | 6 | padre a, sin huérfanos |
| satcuenta.id_cuenta_v0_21_2_1 | satcuenta.id_node_v0_21_2_1 | 1849 / 1848 | 1533 / 163 | 1688 | 18 | 6 | ningún lado es único: no es llave foránea |
| contbanco.idu_satcuenta_v0_21_2_1 | satcuenta.idu_satcuentakey_v0_21_2_1 | 26 / 26 | 448 / 448 | 2 | 424 | 6 | uno a uno con huérfanos |
| inv_cat.id_cat | inv_cat_user_info.id_inv_cat | 2018 / 2018 | 0 / 0 | 2018 | 0 | 5 | sin datos |
| prov.id_prov | prov_useracceso.id_prov | 398 / 398 | 1624 / 398 | 0 | 0 | 5 | padre a, sin huérfanos |
| asunto_task.idu_task | asunto_mensaje.idu_task_v0_25_1 | 10276 / 10276 | 53382 / 20578 | 921 | 43429 | 5 | padre a, 43429 huérfanos |
| lot_lot.id_lot | barril.zsubpoiduv19_0active_id_lot | 2547 / 2547 | 0 / 0 | 2547 | 0 | 5 | sin datos |
| user.id_userrec | contbanco_useracceso.id_userrec_v0_22_1 | 33 / 33 | 114 / 11 | 22 | 0 | 5 | padre a, sin huérfanos |
| user.id_userrec | prov_useracceso.id_userrec_v0_22_1 | 33 / 33 | 1624 / 19 | 14 | 0 | 5 | padre a, sin huérfanos |
| cliente.id_repcobranza | rep_cobranza.id_repcobranza | 1079 / 4 | 9 / 9 | 0 | 5 | 5 | padre b, sin huérfanos |
| bodega.id_bodega | barril.active_id_bodega | 28 / 28 | 2053 / 6 | 23 | 563 | 5 | padre a, 563 huérfanos |
| lot_prod.idu_lotprod | fleteitm.idu_lotproduct | 3338 / 3338 | 16907 / 1141 | 2198 | 2 | 5 | padre a, 2 huérfanos |
| poitm.idu_poitm | fleteitm.idu_poitm | 16420 / 16420 | 804 / 188 | 16232 | 0 | 5 | padre a, sin huérfanos |
| rep_vent.id_repvent | venta.id_repvent | 25 / 25 | 16950 / 22 | 3 | 0 | 5 | padre a, sin huérfanos |
| sat_regfiscal_v0_18_1.id_regfiscal_v0_18_1 | 0_info.company_fiscal_id_regimenfiscal | 25 / 23 | 1 / 1 | 24 | 0 | 5 | padre b, 24 huérfanos |
| venta.id_venta | asunto_mensaje.f_id_venta | 17431 / 17431 | 16282 / 16271 | 1161 | 1 | 5 | padre a, 1 huérfanos |
| cliente.id_cliente | contegreso.concil_id_cliente | 1273 / 1273 | 15 / 11 | 1262 | 0 | 5 | padre a, sin huérfanos |
| user.id_userrec | rep_prod.id_empleado | 33 / 33 | 15 / 15 | 18 | 0 | 5 | uno a uno con huérfanos |
| cliente.id_cliente | cliente_contact.id_cliente | 1273 / 1273 | 2077 / 1153 | 121 | 1 | 4 | padre a, 1 huérfanos |
| contbanco.id_banco | contbanco_useracceso.id_banco | 31 / 31 | 114 / 26 | 6 | 1 | 4 | padre a, 1 huérfanos |
| prov.id_prov | prov_banco.id_prov | 398 / 398 | 171 / 152 | 246 | 0 | 4 | padre a, sin huérfanos |
| prov.id_prov | contegreso.concil_id_prov | 398 / 398 | 6718 / 324 | 74 | 0 | 4 | padre a, sin huérfanos |
| prov.id_prov | contingreso.concil_id_prov | 398 / 398 | 74 / 26 | 372 | 0 | 4 | padre a, sin huérfanos |
| lot_plantilla.id_plantilla | lot_plantilla.id_node | 409 / 409 | 409 / 166 | 244 | 13 | 4 | padre a, 13 huérfanos |
| venta.id_venta | barril.active_id_venta | 17431 / 17431 | 2051 / 225 | 17207 | 68 | 4 | padre a, 68 huérfanos |
| inv_itm.id_invitm | barril.active_id_invitm_v0_19_0 | 1366 / 1366 | 2051 / 38 | 1330 | 1095 | 4 | padre a, 1095 huérfanos |
| cliente.id_cliente | bodega.id_clienteconsignacion | 1273 / 1273 | 6 / 5 | 1268 | 0 | 4 | padre a, sin huérfanos |
| bodega.id_bodega | devo.id_bodega_0_24_1 | 28 / 28 | 4 / 1 | 27 | 0 | 4 | padre a, sin huérfanos |
| contingreso_itmcfdicancelados.uuid_cfdicancelado_v0_18_1 | venta.area_user_facturacion_v_0_28_1r | 992 / 991 | 93 / 68 | 928 | 29 | 4 | ningún lado es único: no es llave foránea |
| contingreso.id_ingreso | contegreso_itm.id_relacionado_ingreso | 19887 / 19887 | 87 / 74 | 19813 | 0 | 4 | padre a, sin huérfanos |
| devo.id_devo_v0_24_1 | contingreso.concil_id_devo_v0_24_1 | 4 / 4 | 3 / 3 | 1 | 0 | 4 | uno a uno con huérfanos |
| contegreso.id_egreso | contingreso_itm.id_relacionado_egreso | 8344 / 8344 | 86 / 69 | 8275 | 0 | 4 | padre a, sin huérfanos |
| devo.id_devo_v0_24_1 | devoitm.id_devo_v0_24_1 | 4 / 4 | 9 / 4 | 0 | 0 | 4 | padre a, sin huérfanos |
| inv_itm.id_invitm | lot_insumo.id_invitm | 1366 / 1366 | 24633 / 460 | 906 | 0 | 4 | padre a, sin huérfanos |
| poitm.idu_poitm | lot_insumo.idu_poitm | 16420 / 16420 | 23268 / 2526 | 13896 | 99 | 4 | padre a, 99 huérfanos |
| lot_prod.idu_lotprod | lot_insumo.idu_lotproduct | 3338 / 3338 | 1363 / 623 | 2715 | 0 | 4 | padre a, sin huérfanos |
| bodega.id_bodega | lot_insumo.id_bodega | 28 / 28 | 24633 / 10 | 18 | 0 | 4 | padre a, sin huérfanos |
| bodega.id_bodega | lot_lot.id_bodegaalta_v0_18_3 | 28 / 28 | 2494 / 12 | 16 | 0 | 4 | padre a, sin huérfanos |
| inv_cat.id_cat | lot_plantilla.id_inv_cat_node | 2018 / 2018 | 110 / 110 | 1908 | 0 | 4 | uno a uno con huérfanos |
| contbanco.id_banco | pofactura_prvsn.id_banco_v0_18_1 | 31 / 31 | 0 / 0 | 31 | 0 | 4 | sin datos |
| inv_cat.id_satps_carpeta | sat_ps.id_claveps | 360 / 9 | 52501 / 52501 | 186 | 52493 | 4 | padre b, 186 huérfanos |
| inv_cat.idu_satunit_carpeta | sat_unit.idu_satunit | 100 / 5 | 2418 / 2418 | 0 | 2413 | 4 | padre b, sin huérfanos |
| lot_bitevento.idu_satunit | sat_unit.idu_satunit | 4834 / 2 | 2418 / 2418 | 4738 | 2417 | 4 | padre b, 4738 huérfanos |
| cliente.idu_asunto_v0_25_1r | asunto_task.idu_asunto_v0_25_1 | 1273 / 1271 | 10275 / 964 | 308 | 2 | 3 | ningún lado es único: no es llave foránea |
| asunto.idu_asunto_v0_25_1 | asunto_user.idu_asunto_v0_25_1 | 1299 / 1299 | 3389 / 1183 | 120 | 5 | 3 | padre a, 5 huérfanos |
| lot_lot.id_lot | barril_bitacora.bitonly_id_lot_prodterminado | 2547 / 2547 | 145493 / 349 | 2199 | 117647 | 3 | padre a, 117647 huérfanos |
| barril.idu_barril | ventaitm.idu_barril | 2051 / 2051 | 13785 / 1753 | 299 | 18 | 3 | padre a, 18 huérfanos |
| cliente.id_cliente | barril.active_id_cliente | 1273 / 1273 | 2053 / 121 | 1153 | 1485 | 3 | padre a, 1485 huérfanos |
| inv_presentacion.id_presentacion | lot_prod.id_presentacion | 58 / 58 | 3338 / 31 | 27 | 0 | 3 | padre a, sin huérfanos |
| inv_itm.id_invitm | lot_prod.id_invitm | 1366 / 1366 | 3338 / 250 | 1116 | 0 | 3 | padre a, sin huérfanos |
| lot_prod.idu_lotprod | barril.active_idu_lotprod_v0_19_0 | 3338 / 3338 | 2051 / 108 | 3231 | 1095 | 3 | padre a, 1095 huérfanos |
| asunto.idu_asunto_v0_25_1 | cliente.idu_asunto_v0_25_1r | 1299 / 1299 | 1273 / 1271 | 35 | 7 | 3 | padre a, 7 huérfanos |
| cliente.id_cliente | devo.id_cliente_0_24_1 | 1273 / 1273 | 4 / 4 | 1269 | 0 | 3 | uno a uno con huérfanos |
| venta.id_venta | venta.id_venta_relacionado_07anticipo_v0_18_1 | 17431 / 17431 | 50 / 49 | 17382 | 0 | 3 | padre a, sin huérfanos |
| cliente.idu_asunto_v0_25_1r | asunto_mensaje.idu_asunto_v0_25_1 | 1273 / 1271 | 53977 / 1233 | 77 | 171 | 3 | ningún lado es único: no es llave foránea |
| asunto.idu_asunto_v0_25_1 | asunto_task.idu_asunto_v0_25_1 | 1299 / 1299 | 10275 / 964 | 340 | 8 | 3 | padre a, 8 huérfanos |
| venta.id_venta | barril_bitacora.active_id_venta | 17431 / 17431 | 145493 / 4716 | 12769 | 381 | 3 | padre a, 381 huérfanos |
| cliente.id_cliente | barril_bitacora.active_id_cliente | 1273 / 1273 | 145493 / 217 | 1057 | 119226 | 3 | padre a, 119226 huérfanos |
| bodega.id_bodega | bodega_userinfo.bodega_id | 28 / 28 | 0 / 0 | 28 | 0 | 3 | sin datos |
| po.id_po | contingreso_itm.id_po_impuesto | 9928 / 9928 | 20737 / 52 | 9878 | 599 | 3 | padre a, 599 huérfanos |
| poitm.idu_poitm | devoitm.idu_poitm_v0_24_1 | 16420 / 16420 | 0 / 0 | 16420 | 0 | 3 | sin datos |
| lot_prod.idu_lotprod | devoitm.idu_lotprod_v0_24_1 | 3338 / 3338 | 9 / 7 | 3331 | 0 | 3 | padre a, sin huérfanos |
| fleteitm.id_invitm | inv_itm.id_invitm | 17711 / 248 | 1366 / 1366 | 0 | 1118 | 3 | padre b, sin huérfanos |
| inv_cat.id_node | inv_itm.id_invitm | 2018 / 365 | 1366 / 1366 | 375 | 1126 | 3 | padre b, 375 huérfanos |
| devoitm.id_invitm_v0_24_1 | inv_itm.id_invitm | 9 / 5 | 1366 / 1366 | 0 | 1361 | 3 | padre b, sin huérfanos |
| inv_price_list.idu_price | inv_itm_precio.idu_price | 31 / 31 | 1438 / 27 | 4 | 0 | 3 | padre a, sin huérfanos |
| inv_itm.id_invitm | inv_itm_precio.id_invitm | 1366 / 1366 | 1438 / 405 | 962 | 1 | 3 | padre a, 1 huérfanos |
| inv_cat.id_itm | lot_prod.id_invitm | 1649 / 1382 | 3338 / 250 | 1151 | 0 | 3 | ningún lado es único: no es llave foránea |
| inv_itm.id_invitm | lot_bitinsumo.id_invitm | 1366 / 1366 | 31956 / 358 | 1008 | 0 | 3 | padre a, sin huérfanos |
| inv_itm.id_invitm | lot_bitprep.id_invitm | 1366 / 1366 | 9 / 8 | 1358 | 0 | 3 | padre a, sin huérfanos |
| rep_prod.id_repprod | lot_lot.id_repprod_v0_21_3_2 | 15 / 15 | 2547 / 8 | 8 | 455 | 3 | padre a, 455 huérfanos |
| inv_itm.id_invitm | lot_instruct.id_invitm | 1366 / 1366 | 235940 / 277 | 1090 | 199969 | 3 | padre a, 199969 huérfanos |
| prov_banco.idu_provbanco | pofactura.idu_provbanco_v0_22_1r | 171 / 171 | 525 / 47 | 124 | 0 | 3 | padre a, sin huérfanos |
| prov.id_prov | prov_tag.id_proveedor | 398 / 398 | 2347 / 399 | 0 | 1 | 3 | padre a, 1 huérfanos |
| inv_cat.id_cat | prov_tag.id_cat | 2018 / 2018 | 1950 / 1027 | 998 | 9 | 3 | padre a, 9 huérfanos |
| lot_lot.idu_satunit | sat_unit.idu_satunit | 2547 / 2 | 2418 / 2418 | 0 | 2416 | 3 | padre b, sin huérfanos |
| cliente.id_fiscal_regfiscal_v0_18_1 | sat_regfiscal_v0_18_1.id_regfiscal_v0_18_1 | 948 / 9 | 25 / 23 | 0 | 16 | 3 | ningún lado es único: no es llave foránea |
| lot_bitevento.id_lot | lot_lot.id_lot | 5660 / 1068 | 2547 / 2547 | 1 | 1480 | 2 | padre b, 1 huérfanos |
| lot_bitinsumo.id_lot | lot_lot.id_lot | 31956 / 2399 | 2547 / 2547 | 1 | 149 | 2 | padre b, 1 huérfanos |
| satcuenta.id_cuenta_v0_21_2_1 | satcuenta_hist.id_cuenta_v0_21_2_1r | 1849 / 1848 | 10592 / 467 | 1381 | 0 | 2 | ningún lado es único: no es llave foránea |
| lot_bitproduct.id_lot | lot_lot.id_lot | 713 / 407 | 2547 / 2547 | 5 | 2145 | 2 | padre b, 5 huérfanos |
| user.id_userrec | asunto.dm_userrecid_integrante01_v0_25_1 | 33 / 33 | 33 / 6 | 27 | 0 | 2 | padre a, sin huérfanos |
| user.id_userrec | asunto.dm_userrecid_integrante02_v0_25_1 | 33 / 33 | 33 / 14 | 19 | 0 | 2 | padre a, sin huérfanos |
| report_userinfo.rfc_cliente_v0_22_7 | cliente.fiscal_rfc | 0 / 0 | 978 / 742 | 0 | 978 | 2 | sin datos |
| rep_comp.id_repcomp | cliente.id_repcobranza | 26 / 26 | 1079 / 4 | 22 | 0 | 2 | padre a, sin huérfanos |
| barril.idu_barril | fleteitm.idu_barril | 2051 / 2051 | 25329 / 1545 | 507 | 1 | 2 | padre a, 1 huérfanos |
| inv_price_list.idu_price | venta.idu_price | 31 / 31 | 15806 / 22 | 10 | 246 | 2 | padre a, 246 huérfanos |
| cliente_addenda.id_venta | venta.id_venta | 16 / 16 | 17431 / 17431 | 0 | 17415 | 2 | uno a uno con huérfanos |
| asunto_task.idu_task | api_googledriveitm.f_idu_asuntotask_v0_25_1 | 10276 / 10276 | 385 / 265 | 10015 | 5 | 2 | padre a, 5 huérfanos |
| bodega.id_bodega | barril_bitacora.active_id_bodega | 28 / 28 | 145493 / 9 | 20 | 14227 | 2 | padre a, 14227 huérfanos |
| flete.id_flete | barril_bitacora.active_id_flete | 1282 / 1282 | 145490 / 624 | 659 | 96271 | 2 | padre a, 96271 huérfanos |
| inv_itm.id_invitm | barril_bitacora.active_id_invitmid_v0_19_0 | 1366 / 1366 | 145493 / 76 | 1292 | 65040 | 2 | padre a, 65040 huérfanos |
| lot_prod.idu_lotprod | barril_bitacora.active_idu_lotprod_v0_19_0 | 3338 / 3338 | 145493 / 611 | 2729 | 65062 | 2 | padre a, 65062 huérfanos |
| poitm.idu_poitm | bodegaitm_hist.idu_poitm | 16420 / 16420 | 29933 / 3011 | 13419 | 105 | 2 | padre a, 105 huérfanos |
| lot_prod.idu_lotprod | bodegaitm_hist.idu_lotprod | 3338 / 3338 | 11417 / 1787 | 1562 | 27 | 2 | padre a, 27 huérfanos |
| bodega.id_bodega | bodegaitm_hist.id_bodega | 28 / 28 | 41350 / 25 | 3 | 0 | 2 | padre a, sin huérfanos |
| cliente.id_cliente | cliente_status3d.id_cliente_v0_25_1 | 1273 / 1273 | 7479 / 1153 | 122 | 3 | 2 | padre a, 3 huérfanos |
| contbanco_itm.id_banco | contbanco.datos_cuentanumero | 27406 / 25 | 17 / 12 | 27406 | 17 | 2 | ningún lado es único: no es llave foránea |
| contingreso.id_ingreso | contegreso.concil_id_ingresoidtransfer_v0_18_1 | 19887 / 19887 | 1583 / 1583 | 18304 | 0 | 2 | uno a uno con huérfanos |
| prov.id_prov | contegreso_itm.periodofiscal_avisoisb_v0_22_7r | 398 / 398 | 346 / 1 | 397 | 0 | 2 | padre a, sin huérfanos |
| pofactura.idu_pofactura | contegreso_clitms.relate_idu_pofactura_v0_22_1 | 10714 / 10714 | 1 / 1 | 10713 | 0 | 2 | uno a uno con huérfanos |
| contingreso.id_ingreso | contegreso_clitms.relate_id_ingreso_v0_22_1 | 19887 / 19887 | 0 / 0 | 19887 | 0 | 2 | sin datos |
| contegreso.id_egreso | contingreso.concil_id_egresoidtransfer_v0_18_1 | 8344 / 8344 | 1583 / 1583 | 6761 | 0 | 2 | uno a uno con huérfanos |
| venta.id_venta | contingreso_clitms.relate_id_venta_v0_22_1 | 17431 / 17431 | 2 / 2 | 17429 | 0 | 2 | uno a uno con huérfanos |
| contegreso.id_egreso | contingreso_clitms.relate_id_egreso_v0_22_1 | 8344 / 8344 | 0 / 0 | 8344 | 0 | 2 | sin datos |
| ventaitm.idu_ventaitm | devoitm.idu_ventaitm_v0_24_1 | 59266 / 59265 | 9 / 9 | 59257 | 0 | 2 | padre b, 59257 huérfanos |
| barril.idu_barril | devoitm.idu_barril_v0_24_1 | 2051 / 2051 | 7 / 7 | 2044 | 0 | 2 | uno a uno con huérfanos |
| venta.id_venta | devoitm.id_venta_v0_24_1 | 17431 / 17431 | 9 / 4 | 17427 | 0 | 2 | padre a, sin huérfanos |
| bodegaitm.id_invitm | inv_itm.id_invitm | 945 / 580 | 1366 / 1366 | 0 | 786 | 2 | padre b, sin huérfanos |
| lot_plantilla.id_node | inv_itm.g_id_recetanode_simglobal_v0_21_1r | 409 / 166 | 243 / 101 | 190 | 0 | 2 | ningún lado es único: no es llave foránea |
| pref_venta.id_invitm_paracierresaldosmenores_v0_22_1 | inv_itm.id_invitm | 1 / 1 | 1366 / 1366 | 0 | 1365 | 2 | uno a uno con huérfanos |
| inv_cat.idu_classify1_v0_20_0 | inv_itm_class1.idu_classify1_v0_20_0 | 16 / 12 | 19 / 19 | 0 | 7 | 2 | padre b, sin huérfanos |
| inv_cat.idu_classify2_v0_20_0 | inv_itm_class2.idu_classify2_v0_20_0 | 8 / 7 | 23 / 23 | 0 | 16 | 2 | padre b, sin huérfanos |
| inv_cat.idu_classify3_v0_20_0 | inv_itm_class3.idu_classify3_v0_20_0 | 123 / 11 | 13 / 13 | 0 | 2 | 2 | padre b, sin huérfanos |
| inv_cat.idu_classify4_v0_20_0 | inv_itm_class4.idu_classify4_v0_20_0 | 123 / 50 | 55 / 55 | 0 | 5 | 2 | padre b, sin huérfanos |
| inv_presentacion.id_presentacion | lot_insumo.id_presentacionsoloaplica | 58 / 58 | 5059 / 17 | 41 | 0 | 2 | padre a, sin huérfanos |
| lot_proceso_cat.idu_proceso | lot_bitprep.idu_proceso | 79 / 79 | 760 / 3 | 78 | 756 | 2 | padre a, 756 huérfanos |
| inv_presentacion.id_presentacion | lot_bitproduct.id_presentacion | 58 / 58 | 641 / 11 | 47 | 0 | 2 | padre a, sin huérfanos |
| satcuenta_hist.id_periodo_v0_21_2_1r | lot_lot.id_lot | 10592 / 48 | 2547 / 2547 | 143 | 2501 | 2 | padre b, 143 huérfanos |
| inv_cat.id_cat | lot_lot.yield_real_percentdeesperado_v0_22_1r | 2018 / 2018 | 1616 / 790 | 1970 | 868 | 2 | padre a, 868 huérfanos |
| lot_proceso_cat.idu_proceso | lot_instruct.idu_proceso | 79 / 79 | 484114 / 40 | 41 | 91 | 2 | padre a, 91 huérfanos |
| prov_banco.idu_provbanco | pofactura_prvsn.idu_provbanco_v0_22_1 | 171 / 171 | 0 / 0 | 171 | 0 | 2 | sin datos |
| inv_cat.id_itm | poitm.id_invitm | 1649 / 1382 | 16420 / 1010 | 635 | 81 | 2 | ningún lado es único: no es llave foránea |
| prov.id_prov | prov_contact.id_proveedor | 398 / 398 | 331 / 251 | 147 | 0 | 2 | padre a, sin huérfanos |
| inv_itm.id_invitm | receta_elab.id_invitm | 1366 / 1366 | 21 / 14 | 1353 | 5 | 2 | padre a, 5 huérfanos |
| lot_proceso_cat.idu_proceso | receta_elab.idu_proceso | 79 / 79 | 28 / 4 | 75 | 0 | 2 | padre a, sin huérfanos |
| inv_itm.id_invitm | receta_evento.id_invitm | 1366 / 1366 | 1 / 1 | 1366 | 1 | 2 | uno a uno con huérfanos |
| user.id_userrec | rep_almacen.id_userrec | 33 / 33 | 14 / 14 | 19 | 0 | 2 | uno a uno con huérfanos |
| sat_unit.idu_satunit | rep_vent.metacontenido_idu_unitsat_cont | 2418 / 2418 | 13 / 2 | 2416 | 0 | 2 | padre a, sin huérfanos |
| cliente_classify2.idu_classify2 | rep_vent.prefnewcliente_idu_classify2_v0_16_0 | 30 / 30 | 0 / 0 | 30 | 0 | 2 | sin datos |
| cliente_classify3.idu_classify3 | rep_vent.prefnewcliente_idu_classify3_v0_16_0 | 4 / 4 | 0 / 0 | 4 | 0 | 2 | sin datos |
| cliente_classify1.idu_classify1 | rep_vent.prefnewcliente_idu_classify1_v0_16_0 | 17 / 17 | 2 / 2 | 15 | 0 | 2 | uno a uno con huérfanos |
| bodega.id_bodega | rep_vent.prefnewcliente_id_bodega_v0_16_0 | 28 / 28 | 4 / 2 | 26 | 0 | 2 | padre a, sin huérfanos |
| rep_cobranza.id_repcobranza | rep_vent.prefnewcliente_id_repcobranza_v0_16_0 | 9 / 9 | 5 / 2 | 7 | 0 | 2 | padre a, sin huérfanos |
| cliente_classify4.idu_classify4 | rep_vent.prefnewcliente_idu_classify4_v0_20_0 | 16 / 16 | 0 / 0 | 16 | 0 | 2 | sin datos |
| rep_vent.id_repvent | report_userinfo.id_repvent_v0_22_7 | 25 / 25 | 0 / 0 | 25 | 0 | 2 | sin datos |
| bodega.id_bodega | report_userinfo.id_bodega_v0_21_3_5 | 28 / 28 | 0 / 0 | 28 | 0 | 2 | sin datos |
| cliente.id_cliente | report_userinfo.id_cliente_v0_22_7 | 1273 / 1273 | 0 / 0 | 1273 | 0 | 2 | sin datos |
| venta.idu_tc_moneda_v0_16_0 | sat_moneda.idu_tipomoneda | 17440 / 2 | 178 / 178 | 0 | 176 | 2 | padre b, sin huérfanos |
| pofactura.idu_moneda_v0_18_1 | sat_moneda.idu_tipomoneda | 10712 / 3 | 178 / 178 | 0 | 175 | 2 | padre b, sin huérfanos |
| receta_elab.idu_satunit | sat_unit.idu_satunit | 16 / 3 | 2418 / 2418 | 0 | 2415 | 2 | padre b, sin huérfanos |
| receta_evento.idu_satunit | sat_unit.idu_satunit | 1 / 1 | 2418 / 2418 | 1 | 2418 | 2 | uno a uno con huérfanos |
| lot_bitprep.idu_satunit | sat_unit.idu_satunit | 9 / 1 | 2418 / 2418 | 0 | 2417 | 2 | padre b, sin huérfanos |
| lot_instruct.idu_satunit | sat_unit.idu_satunit | 35971 / 5 | 2418 / 2418 | 0 | 2413 | 2 | padre b, sin huérfanos |
| inv_cat.idu_satunitcontenido_carpeta | sat_unit.idu_satunit | 96 / 6 | 2418 / 2418 | 0 | 2412 | 2 | padre b, sin huérfanos |
| inv_presentacion.idu_sat_unit_venta | sat_unit.idu_satunit | 48 / 3 | 2418 / 2418 | 0 | 2415 | 2 | padre b, sin huérfanos |
| venta.idu_cdfi_usocdfi | sat_uso_cfdi.idu_uso_cfdi | 17282 / 4 | 24 / 24 | 0 | 20 | 2 | padre b, sin huérfanos |
| report_headerurls.idu_reporteheader | satcuenta.idu_satcuentakey_v0_21_2_1 | 28 / 28 | 448 / 448 | 28 | 448 | 2 | uno a uno con huérfanos |
| bodegaitm_hist.id_periodobit | satcuenta_periodo.id_periodo_bit | 41350 / 48 | 48 / 48 | 0 | 0 | 2 | padre b, sin huérfanos |
| 0_role.idu_role | user_role.idu_role | 16 / 16 | 528 / 16 | 0 | 0 | 2 | padre a, sin huérfanos |
| inv_itm.id_invitm | ventaitm_masfrequent.id_invitm_v0_23_1 | 1366 / 1366 | 0 / 0 | 1366 | 0 | 2 | sin datos |
| user.id_userrec | user_role.id_userrec | 33 / 33 | 528 / 33 | 0 | 0 | 1 | padre a, sin huérfanos |
| pofactura.idu_pofactura | pofactura_userinfo.idu_factura | 10714 / 10714 | 1 / 1 | 10714 | 1 | 1 | uno a uno con huérfanos |
| bodegaitm.id_invitm | inv_cat.id_itm | 945 / 580 | 1649 / 1382 | 0 | 1000 | 1 | ningún lado es único: no es llave foránea |
| lot_prod.id_lot | barril.zsubpoiduv19_0active_id_lot | 3338 / 2493 | 0 / 0 | 3338 | 0 | 1 | sin datos |
| lot_insumo.id_lot | lot_prod.id_lot | 24633 / 2401 | 3338 / 2493 | 87 | 102 | 1 | ningún lado es único: no es llave foránea |
| satcuenta.id_cuenta_v0_21_2_1 | satcuenta_userinfo.id_cuenta_v0_21_2_1 | 1849 / 1848 | 0 / 0 | 1849 | 0 | 1 | sin datos |
| ventaitm.id_venta | barril.active_id_venta | 59265 / 17428 | 2051 / 225 | 57841 | 1553 | 1 | ningún lado es único: no es llave foránea |
| venta.id_cliente | barril.active_id_cliente | 17430 / 888 | 2053 / 121 | 10523 | 1525 | 1 | ningún lado es único: no es llave foránea |
| contegreso.id_egreso | contegreso_clitms.id_egreso_v0_22_1 | 8344 / 8344 | 0 / 0 | 8344 | 0 | 1 | sin datos |
| inv_presentacion.idu_sat_unit_contenido | lot_lot.idu_satunit | 48 / 3 | 2547 / 2 | 2 | 0 | 1 | ningún lado es único: no es llave foránea |
| lot_lot.id_lot | lot_instruct.id_lot | 2547 / 2547 | 487019 / 2571 | 0 | 223112 | 1 | padre a, 223112 huérfanos |
| prov_banco.id_prov | prov_tag.id_proveedor | 171 / 152 | 2347 / 399 | 0 | 1162 | 1 | ningún lado es único: no es llave foránea |
| lot_plantilla.id_plantilla | receta_elab.id_receta | 409 / 409 | 28 / 2 | 407 | 0 | 1 | padre a, sin huérfanos |
| ventadash_config_cliente.rfc_cliente_v0_23_1 | cliente.fiscal_rfc | 0 / 0 | 978 / 742 | 0 | 978 | 1 | sin datos |
| asunto.idu_asunto_v0_25_1 | asunto_mensaje.idu_asunto_v0_25_1 | 1299 / 1299 | 53977 / 1233 | 74 | 12 | 1 | padre a, 12 huérfanos |
| cliente.id_cliente | cliente_banco.id_cliente | 1273 / 1273 | 0 / 0 | 1273 | 0 | 1 | sin datos |
| cliente.id_cliente | cliente_userinfo.id_cliente | 1273 / 1273 | 0 / 0 | 1273 | 0 | 1 | sin datos |
| contingreso.id_ingreso | contingreso_clitms.id_ingreso_v0_22_1 | 19887 / 19887 | 0 / 0 | 19887 | 0 | 1 | sin datos |
| bodegaitm_hist.id_invitm | inv_itm.id_invitm | 41350 / 816 | 1366 / 1366 | 0 | 550 | 1 | padre b, sin huérfanos |
| api_googledriveitm.f_idu_invitm_v0_27_1 | inv_itm.id_invitm | 16 / 15 | 1366 / 1366 | 0 | 1351 | 1 | padre b, sin huérfanos |
| inv_presentacion.id_presentacion | inv_presentacion_user_info.id_presentacion_v0_28_1 | 58 / 58 | 0 / 0 | 58 | 0 | 1 | sin datos |
| lot_bitprep.id_lot | lot_lot.id_lot | 760 / 717 | 2547 / 2547 | 35 | 1831 | 1 | padre b, 35 huérfanos |
| lot_proceso_cat.idu_proceso | lot_proceso_user_info.idu_proceso_v0_28_1 | 79 / 79 | 0 / 0 | 79 | 0 | 1 | sin datos |
| lot_serie_cat.idu_serie_v0_28_1 | lot_serie_user_info.idu_serie_v0_28_1 | 551 / 551 | 0 / 0 | 551 | 0 | 1 | sin datos |
| pofactura.id_prov | prov_banco.id_prov | 10714 / 338 | 171 / 152 | 2904 | 0 | 1 | ningún lado es único: no es llave foránea |
| lot_plantilla.id_plantilla | receta_evento.id_receta | 409 / 409 | 1 / 1 | 408 | 0 | 1 | uno a uno con huérfanos |
| prov_useracceso.id_userrec_v0_22_1 | rep_comp.id_userrec | 1624 / 19 | 26 / 26 | 1 | 8 | 1 | padre b, 1 huérfanos |
| rep_comp.id_userrec | user_role.id_userrec | 26 / 26 | 528 / 33 | 0 | 112 | 1 | padre a, 112 huérfanos |
| bodega.id_bodega | ventadash_config_bodega.id_bodega_v0_23_1 | 28 / 28 | 0 / 0 | 28 | 0 | 1 | sin datos |
| cliente.id_cliente | ventadash_config_cliente.id_cliente_v0_23_1 | 1273 / 1273 | 0 / 0 | 1273 | 0 | 1 | sin datos |
| cliente_classify1.idu_classify1 | ventadash_config_classify1.idu_classify1_v0_23_1 | 17 / 17 | 0 / 0 | 17 | 0 | 1 | sin datos |
| cliente_classify2.idu_classify2 | ventadash_config_classify2.idu_classify2_v0_23_1 | 30 / 30 | 0 / 0 | 30 | 0 | 1 | sin datos |
| cliente_classify3.idu_classify3 | ventadash_config_classify3.idu_classify3_v0_23_1 | 4 / 4 | 0 / 0 | 4 | 0 | 1 | sin datos |
| cliente_classify4.idu_classify4 | ventadash_config_classify4.idu_classify4_v0_23_1 | 16 / 16 | 0 / 0 | 16 | 0 | 1 | sin datos |
| rep_vent.id_repvent | ventadash_config_repvent.id_repvent_v0_23_1 | 25 / 25 | 24 / 8 | 17 | 0 | 1 | padre a, sin huérfanos |
| flete.id_flete | barril.active_id_flete | 1282 / 1282 | 2051 / 2 | 1281 | 1971 | 1 | padre a, 1971 huérfanos |
| poitm.idu_poitm | barril.active_idu_poitm_v0_19_0 | 16420 / 16420 | 2051 / 1 | 16420 | 2051 | 1 | padre a, 2051 huérfanos |
| bodega.id_bodega | cliente.id_bodega_entregalocal | 28 / 28 | 978 / 9 | 19 | 0 | 1 | padre a, sin huérfanos |
| cliente_classify1.idu_classify1 | cliente.dest_isbconcita_v0_26_3r | 17 / 17 | 2 / 2 | 17 | 2 | 1 | uno a uno con huérfanos |
| user.id_userrec | cliente.status_cerradoorpasivomanual_userrecid_v0_25_2 | 33 / 33 | 213 / 6 | 27 | 0 | 1 | padre a, sin huérfanos |
| inv_cat.id_cat | flete.enproceso_isb_v0_21_2_1 | 2018 / 2018 | 1105 / 1 | 2018 | 1105 | 1 | padre a, 1105 huérfanos |
| inv_cat.id_cat | flete.enproceso_progreso_v0_21_2_1 | 2018 / 2018 | 1105 / 81 | 2017 | 581 | 1 | padre a, 581 huérfanos |
| bodega.id_bodega | prov.id_bodegareceptor_v0_18_1 | 28 / 28 | 17 / 5 | 23 | 0 | 1 | padre a, sin huérfanos |
| flete.id_userrec_creado_v0_25_2 | user.id_userrec | 478 / 7 | 33 / 33 | 0 | 26 | 1 | padre b, sin huérfanos |
| flete.id_userrec_desempacado_v0_25_2 | user.id_userrec | 478 / 6 | 33 / 33 | 0 | 27 | 1 | padre b, sin huérfanos |
| api_factura_serie.id_serie | venta.id_cfdi_serie_v0_16_0 | 19 / 19 | 16113 / 3 | 17 | 1 | 1 | padre a, 1 huérfanos |
| venta.cfdi_uuid | venta.area_user_facturacion_v_0_28_1r | 17381 / 17381 | 93 / 68 | 17380 | 92 | 1 | padre a, 92 huérfanos |
| contingreso_itmcfdicancelados.uuid_cfdisustituto_v0_18_1 | venta.area_user_facturacion_v_0_28_1r | 7 / 7 | 93 / 68 | 7 | 93 | 1 | padre a, 93 huérfanos |
| contingreso_itmcfdicancelados.uuid_cfdisustituto_v0_18_1 | venta.cfdi_uuid | 7 / 7 | 17381 / 17381 | 0 | 17374 | 1 | uno a uno con huérfanos |
| contingreso_itmcfdicancelados.uuid_cfdicancelado_v0_18_1 | venta.cfdi_uuid | 992 / 991 | 17381 / 17381 | 797 | 17187 | 1 | padre b, 797 huérfanos |
| user.id_userrec | venta.credit_anular_id_userrec_quienloanulo_v0_23_1 | 33 / 33 | 2799 / 14 | 27 | 158 | 1 | padre a, 158 huérfanos |
| user.id_userrec | venta.cfdi_cancel_id_userrec_v0_26_1 | 33 / 33 | 90 / 3 | 30 | 0 | 1 | padre a, sin huérfanos |
| venta.cfdi_uuid | venta.cfdi_cancel_uuid_04relacionadosub_origennewsustituido_v0_26_2 | 17381 / 17381 | 1 / 1 | 17380 | 0 | 1 | uno a uno con huérfanos |
| venta.cfdi_uuid | venta.cfdi_cancel_uuid_04relacionadosub_newenorignsustituto_v0_26_2 | 17381 / 17381 | 1 / 1 | 17380 | 0 | 1 | uno a uno con huérfanos |
| barril.idu_barril | 0_label.id_link | 2051 / 2051 | 0 / 0 | 2051 | 0 | 1 | sin datos |
| prov.id_prov | pref_cont.prov_id_proveedor_sat | 398 / 398 | 1 / 1 | 397 | 0 | 1 | uno a uno con huérfanos |
| venta.clcfdi_cpexpedicion_v0_26_4 | pref_cont_cpsexpidicion.expecicion_cp_v0_27_1 | 1094 / 3 | 2 / 2 | 1094 | 2 | 1 | padre b, 1094 huérfanos |
| bodega.id_bodega | pref_prod.id_bodegaprefaltaproducto | 28 / 28 | 1 / 1 | 27 | 0 | 1 | uno a uno con huérfanos |
| bodega.id_bodega | pref_prod.id_bodegaprefbajainsumo | 28 / 28 | 1 / 1 | 27 | 0 | 1 | uno a uno con huérfanos |
| venta.id_venta | api_googledriveitm.f_id_venta_v0_23_1 | 17431 / 17431 | 6579 / 4000 | 13451 | 21 | 1 | padre a, 21 huérfanos |
| pofactura.idu_pofactura | api_googledriveitm.f_idu_pofactura_v0_24_1 | 10714 / 10714 | 6102 / 2993 | 7745 | 37 | 1 | padre a, 37 huérfanos |
| devo.id_devo_v0_24_1 | api_googledriveitm.f_id_devo_v0_24_1 | 4 / 4 | 0 / 0 | 4 | 0 | 1 | sin datos |
| cliente.id_cliente | api_googledriveitm.f_id_cliente_v0_24_1 | 1273 / 1273 | 185 / 81 | 1192 | 0 | 1 | padre a, sin huérfanos |
| cliente.id_cliente | api_googledriveitm.f_id_clienteexp_v0_25_2 | 1273 / 1273 | 7598 / 1265 | 9 | 6 | 1 | padre a, 6 huérfanos |
| user.id_userrec | api_fmbackendacceso.id_userrec | 33 / 33 | 0 / 0 | 33 | 0 | 1 | sin datos |
| user.id_userrec | api_configreporte.idu_userrec | 33 / 33 | 11 / 3 | 30 | 0 | 1 | padre a, sin huérfanos |
| contingreso.id_ingreso | asunto_mensaje.f_id_ingreso | 19887 / 19887 | 5510 / 5509 | 14378 | 0 | 1 | padre a, sin huérfanos |
| api_googledriveitm.idu_docprimarykey_v0_23_1 | asunto_mensaje.f_idu_googledriveitm_v0_25_1 | 20886 / 20886 | 385 / 385 | 20501 | 0 | 1 | uno a uno con huérfanos |
| user.id_userrec | asunto_user.id_userrec_v0_25_1 | 33 / 33 | 3389 / 22 | 11 | 0 | 1 | padre a, sin huérfanos |
| cliente.idu_asunto_v0_25_1r | asunto_user.idu_asunto_v0_25_1 | 1273 / 1271 | 3389 / 1183 | 123 | 68 | 1 | ningún lado es único: no es llave foránea |
| poitm.idu_poitm | barril_bitacora.active_idu_poitm_v0_19_0 | 16420 / 16420 | 145492 / 1 | 16420 | 145492 | 1 | padre a, 145492 huérfanos |
| devoitm.idu_devoitm_v0_24_1 | barril_bitacora.active_idu_devoitm_v0_24_1 | 9 / 9 | 7 / 7 | 2 | 0 | 1 | uno a uno con huérfanos |
| user.id_userrec | calevento.id_user_created_v0_21_3_4 | 33 / 33 | 0 / 0 | 33 | 0 | 1 | sin datos |
| user.id_userrec | calevento.id_user_assigned_v0_21_3_4 | 33 / 33 | 0 / 0 | 33 | 0 | 1 | sin datos |
| contbanco.id_banco | cliente_contact.whatapp_html_temp_v0_24_5r | 31 / 31 | 0 / 0 | 31 | 0 | 1 | sin datos |
| cliente.id_cliente | cliente_red.cliente_id | 1273 / 1273 | 0 / 0 | 1273 | 0 | 1 | sin datos |
| user.id_userrec | cliente_status3d.id_userrec_repvent_v0_25_1 | 33 / 33 | 6196 / 20 | 13 | 0 | 1 | padre a, sin huérfanos |
| cliente.id_cliente | contbanco_itmcred.id_cliente_v0_22_1 | 1273 / 1273 | 0 / 0 | 1273 | 0 | 1 | sin datos |
| prov.id_prov | contbanco_itmcred.id_prov_v0_22_1 | 398 / 398 | 0 / 0 | 398 | 0 | 1 | sin datos |
| contbanco.id_banco | contbanco_itmcred.id_banco_transferencia_v0_22_1 | 31 / 31 | 0 / 0 | 31 | 0 | 1 | sin datos |
| contbanco_itm.id_bancoitm | contbanco_itmcred.id_bancoitm_transferencia_v0_22_1 | 27407 / 27406 | 0 / 0 | 27407 | 0 | 1 | sin datos |
| contbanco_itm.id_bancoitm | contbanco_itmcred.id_bancoitmv0_22_1 | 27407 / 27406 | 0 / 0 | 27407 | 0 | 1 | sin datos |
| venta.id_venta | contbanco_itmcred.id_venta_v0_22_1 | 17431 / 17431 | 0 / 0 | 17431 | 0 | 1 | sin datos |
| pofactura.idu_pofactura | contbanco_itmcred.idu_pofactura_v0_22_1 | 10714 / 10714 | 0 / 0 | 10714 | 0 | 1 | sin datos |
| pofactura_prvsn.idu_pofactura | contegreso_clitms.relate_idu_pofactura_v0_22_1 | 0 / 0 | 1 / 1 | 0 | 1 | 1 | sin datos |
| contingreso.concil_id_devo_v0_24_1 | devoitm.id_devo_v0_24_1 | 3 / 3 | 9 / 4 | 0 | 1 | 1 | padre a, 1 huérfanos |
| report.idu_reporttrunco_v0_21_1_2r | inv_cat.id_cat | 10 / 10 | 2018 / 2018 | 10 | 2018 | 1 | uno a uno con huérfanos |
| fleteitm.id_invitm | inv_cat.id_itm | 17711 / 248 | 1649 / 1382 | 0 | 1261 | 1 | ningún lado es único: no es llave foránea |
| pref_venta.id_invitm_parareproducirfacturasconsaldo_v0_20_2 | inv_itm.id_invitm | 1 / 1 | 1366 / 1366 | 0 | 1365 | 1 | uno a uno con huérfanos |
| devoitm.id_invitm_v0_24_1 | inv_itm_precio.id_invitm | 9 / 5 | 1438 / 405 | 0 | 1388 | 1 | ningún lado es único: no es llave foránea |
| bodega.id_bodega | inv_itm_user_info.constrain_id_bodega_v0_21_1 | 28 / 28 | 0 / 0 | 28 | 0 | 1 | sin datos |
| lot_prod.idu_lotprod | inv_itm_user_info.constrain_idu_lotprod_v0_21_1 | 3338 / 3338 | 0 / 0 | 3338 | 0 | 1 | sin datos |
| poitm.idu_poitm | inv_itm_user_info.constrain_idu_poitm_v0_21_1 | 16420 / 16420 | 0 / 0 | 16420 | 0 | 1 | sin datos |
| inv_presentacion.id_presentacion | inv_presentacion.id_node_v0_28_1 | 58 / 58 | 58 / 5 | 54 | 51 | 1 | padre a, 51 huérfanos |
| inv_itm.id_invitm | lot_bitconsumible.id_invitm | 1366 / 1366 | 17532 / 86 | 1281 | 1486 | 1 | padre a, 1486 huérfanos |
| satcuenta_userinfo.id_cuenta_v0_21_2_1 | lot_lot.id_lot | 0 / 0 | 2547 / 2547 | 0 | 2547 | 1 | sin datos |
| lot_bitconsumible.id_lot | lot_lot.id_lot | 17532 / 2547 | 2547 / 2547 | 0 | 0 | 1 | padre b, sin huérfanos |
| lot_serie_cat.idu_serie_v0_28_1 | lot_lot.idu_serie_v0_28_1 | 551 / 551 | 2528 / 545 | 6 | 0 | 1 | padre a, sin huérfanos |
| lot_plantilla.id_plantilla | lot_instruct.id_plantilla_v0_28_1 | 409 / 409 | 0 / 0 | 409 | 0 | 1 | sin datos |
| lot_proceso_cat.idu_proceso | lot_proceso_cat.idu_node_v0_28_1 | 79 / 79 | 79 / 8 | 72 | 25 | 1 | padre a, 25 huérfanos |
| lot_serie_cat.idu_serie_v0_28_1 | lot_serie_cat.idu_node_v0_28_1 | 551 / 551 | 551 / 4 | 548 | 544 | 1 | padre a, 544 huérfanos |
| contegreso_itm.idu_relacionado_pofactura | poitm.idu_pofactura | 11318 / 10298 | 16420 / 10709 | 4 | 1354 | 1 | ningún lado es único: no es llave foránea |
| api_googledriveitm.f_idu_pofactura_v0_24_1 | poitm.idu_pofactura | 6102 / 2993 | 16420 / 10709 | 37 | 12303 | 1 | ningún lado es único: no es llave foránea |
| pofactura.id_po | poitm.id_po | 10714 / 9929 | 16420 / 9925 | 5 | 0 | 1 | ningún lado es único: no es llave foránea |
| sat_forma_pago.idu_formapago | poimpuesto_itm.pago_idu_formapago_v0_22_7 | 22 / 22 | 0 / 0 | 22 | 0 | 1 | sin datos |
| prov.id_prov | prov_userinfo.id_prov | 398 / 398 | 0 / 0 | 398 | 0 | 1 | sin datos |
| lot_plantilla.id_plantilla | receta_consumible.id_receta | 409 / 409 | 0 / 0 | 409 | 0 | 1 | sin datos |
| inv_itm.id_invitm | receta_consumible.id_invitm | 1366 / 1366 | 0 / 0 | 1366 | 0 | 1 | sin datos |
| inv_itm.id_invitm | receta_insumos.id_inv_itm | 1366 / 1366 | 16 / 13 | 1353 | 0 | 1 | padre a, sin huérfanos |
| lot_plantilla.id_plantilla | receta_insumos.id_receta | 409 / 409 | 16 / 2 | 407 | 0 | 1 | padre a, sin huérfanos |
| inv_itm.id_invitm | receta_prep.id_invitm | 1366 / 1366 | 0 / 0 | 1366 | 0 | 1 | sin datos |
| lot_proceso_cat.idu_proceso | receta_prep.idu_proceso | 79 / 79 | 0 / 0 | 79 | 0 | 1 | sin datos |
| contbanco_useracceso.id_userrec_v0_22_1 | rep_comp.id_userrec | 114 / 11 | 26 / 26 | 0 | 15 | 1 | padre b, sin huérfanos |
| bodega.id_bodega | rep_prod.id_bodegarecibirbarril | 28 / 28 | 6 / 3 | 25 | 0 | 1 | padre a, sin huérfanos |
| user.id_userrec | rep_context.id_userrec_v0_21_3_1 | 33 / 33 | 6 / 6 | 27 | 0 | 1 | uno a uno con huérfanos |
| user.id_userrec | report_config.id_userrec_v_0_26_2 | 33 / 33 | 0 / 0 | 33 | 0 | 1 | sin datos |
| contingreso_itmcfdicancelados.idu_satmotivocancelacion | sat_cfdi_cancelmotivos.idu_clave_v0_18_0 | 992 / 3 | 4 / 4 | 0 | 1 | 1 | padre b, sin huérfanos |
| venta.idu_cdfi_formapago | sat_forma_pago.idu_formapago | 17282 / 6 | 22 / 22 | 0 | 16 | 1 | padre b, sin huérfanos |
| venta.idu_cdfi_metopago | sat_metodo_pago.idu_metodopago | 17379 / 2 | 2 / 2 | 0 | 0 | 1 | padre b, sin huérfanos |
| contbanco.idu_moneda | sat_moneda.idu_tipomoneda | 28 / 1 | 178 / 178 | 0 | 177 | 1 | padre b, sin huérfanos |
| prov.idu_satmoneda_v0_18_1 | sat_moneda.idu_tipomoneda | 398 / 3 | 178 / 178 | 0 | 175 | 1 | padre b, sin huérfanos |
| receta_prep.idu_satunit | sat_unit.idu_satunit | 0 / 0 | 2418 / 2418 | 0 | 2418 | 1 | sin datos |
| receta_consumible.idu_satunit | sat_unit.idu_satunit | 0 / 0 | 2418 / 2418 | 0 | 2418 | 1 | sin datos |
| receta_insumos.idu_satunit | sat_unit.idu_satunit | 16 / 3 | 2418 / 2418 | 0 | 2415 | 1 | padre b, sin huérfanos |
| lot_bitconsumible.idu_satunit | sat_unit.idu_satunit | 16046 / 4 | 2418 / 2418 | 0 | 2414 | 1 | padre b, sin huérfanos |
| lot_bitinsumo.idu_satunit | sat_unit.idu_satunit | 31940 / 6 | 2418 / 2418 | 0 | 2412 | 1 | padre b, sin huérfanos |
| lot_plantilla.idu_satunit_contenido | sat_unit.idu_satunit | 396 / 4 | 2418 / 2418 | 0 | 2414 | 1 | padre b, sin huérfanos |
| pref_prod.idu_satunitcont_v0_21_1 | sat_unit.idu_satunit | 1 / 1 | 2418 / 2418 | 0 | 2417 | 1 | uno a uno con huérfanos |
| satcuenta_hist.id_periodo_v0_21_2_1r | satcuenta_periodo.id_periodo_bit | 10592 / 48 | 48 / 48 | 13 | 1 | 1 | padre b, 13 huérfanos |
| rep_vent.id_userrec | user_role.id_userrec | 25 / 25 | 528 / 33 | 0 | 128 | 1 | padre a, 128 huérfanos |
| rep_prod.id_empleado | user_role.id_userrec | 15 / 15 | 528 / 33 | 0 | 288 | 1 | padre a, 288 huérfanos |
| rep_almacen.id_userrec | user_role.id_userrec | 14 / 14 | 528 / 33 | 0 | 304 | 1 | padre a, 304 huérfanos |
| rep_cobranza.id_userrec | user_role.id_userrec | 9 / 9 | 528 / 33 | 0 | 384 | 1 | padre a, 384 huérfanos |
| ventadash.idu_user_v0_23_1 | ventadash_config_bodega.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_cliente.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_classify1.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_classify2.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_classify3.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_classify4.idu_user_v0_23_1 | 21 / 21 | 0 / 0 | 21 | 0 | 1 | sin datos |
| ventadash.idu_user_v0_23_1 | ventadash_config_repvent.idu_user_v0_23_1 | 21 / 21 | 24 / 8 | 14 | 3 | 1 | padre a, 3 huérfanos |
| sat_ps.id_claveps | ventaitm.id_satclaveps_v0_18_1 | 52501 / 52501 | 58779 / 48 | 52453 | 0 | 1 | padre a, sin huérfanos |
| ventadash.idu_user_v0_23_1 | ventadash_resultdisplay.idu_user_v0_23_1 | 21 / 21 | 113 / 21 | 0 | 0 | 0 | padre a, sin huérfanos |
| lot_bitevento.idu_eventoitm_derecetanounico | calevento.id_u_foreignrecevento | 5665 / 1623 | 5653 / 1622 | 12 | 0 | 0 | ningún lado es único: no es llave foránea |
| calevento.idu_forgeignrec | lot_bitevento.id_lot | 5655 / 1062 | 5660 / 1068 | 0 | 6 | 0 | ningún lado es único: no es llave foránea |
| barril.id_presentacion | lot_prod.id_presentacion | 2051 / 13 | 3338 / 31 | 88 | 2729 | 0 | ningún lado es único: no es llave foránea |
| contbanco_itm.id_banco | contbanco_useracceso.id_banco | 27406 / 25 | 114 / 26 | 6375 | 5 | 0 | ningún lado es único: no es llave foránea |
| pofactura_prvsn.idu_pofactura | pofactura_userinfo.idu_factura | 0 / 0 | 1 / 1 | 0 | 1 | 0 | sin datos |
| ventadash_resultdisplay.id_column_v0_23_1 | ventadash.col_1_v0_23_2 | 113 / 2 | 21 / 1 | 8 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.id_column_v0_23_1 | ventadash.col_2_v0_23_2 | 113 / 2 | 21 / 1 | 105 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.id_column_v0_23_1 | ventadash.col_3_v0_23_2 | 113 / 2 | 21 / 1 | 113 | 21 | 0 | ningún lado es único: no es llave foránea |
| inv_itm_precio.idu_price | ventaitm.idu_pricelistitm | 1438 / 27 | 52526 / 22 | 442 | 655 | 0 | ningún lado es único: no es llave foránea |
| inv_itm_precio.id_invitm | ventaitm.id_invitm | 1438 / 405 | 59265 / 423 | 301 | 9733 | 0 | ningún lado es único: no es llave foránea |
| contegreso.concil_id_prov | pofactura.id_prov | 6718 / 324 | 10714 / 338 | 0 | 87 | 0 | ningún lado es único: no es llave foránea |
| pofactura.id_prov | prov_useracceso.id_prov | 10714 / 338 | 1624 / 398 | 2 | 223 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.idu_row_periodo_v0_23_1 | ventadash.row_dia_v0_23_2 | 113 / 5 | 21 / 1 | 92 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.idu_row_periodo_v0_23_1 | ventadash.row_sem_v0_23_2 | 113 / 5 | 21 / 1 | 91 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.idu_row_periodo_v0_23_1 | ventadash.row_mes_v0_23_2 | 113 / 5 | 21 / 1 | 89 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.idu_row_periodo_v0_23_1 | ventadash.row_tri_v0_23_2 | 113 / 5 | 21 / 1 | 91 | 0 | 0 | ningún lado es único: no es llave foránea |
| ventadash_resultdisplay.idu_row_periodo_v0_23_1 | ventadash.row_ano_v0_23_2 | 113 / 5 | 21 / 1 | 89 | 0 | 0 | ningún lado es único: no es llave foránea |
| report_data.idu_report | report.idu_reporttrunco_v0_21_1_2r | 0 / 0 | 10 / 10 | 0 | 10 | 0 | sin datos |
| asunto_mensaje.idu_asunto_v0_25_1 | asunto_task.idu_asunto_v0_25_1 | 53977 / 1233 | 10275 / 964 | 6418 | 36 | 0 | ningún lado es único: no es llave foránea |
| barril.zsubpoiduv19_0active_id_lot | barril_bitacora.bitonly_id_lot_prodterminado | 0 / 0 | 145493 / 349 | 0 | 145493 | 0 | sin datos |
| devoitm.id_venta_v0_24_1 | barril_bitacora.active_id_venta | 9 / 4 | 145493 / 4716 | 2 | 145479 | 0 | ningún lado es único: no es llave foránea |
| venta.id_bodega | bodegaitm.id_bodega | 15983 / 23 | 945 / 16 | 353 | 28 | 0 | ningún lado es único: no es llave foránea |
| contegreso.id_egreso | contegreso_userinfo.id_egreso_v0_22_1 | 8344 / 8344 | 0 / 0 | 8344 | 0 | 0 | sin datos |
| venta.id_cliente | contingreso.concil_id_cliente | 17430 / 888 | 18145 / 866 | 62 | 5 | 0 | ningún lado es único: no es llave foránea |
| contegreso.concil_id_prov | contingreso.concil_id_prov | 6718 / 324 | 74 / 26 | 4430 | 0 | 0 | ningún lado es único: no es llave foránea |
| barril_bitacora.idu_barril | devoitm.idu_barril_v0_24_1 | 145493 / 2061 | 7 / 7 | 144761 | 0 | 0 | padre b, 144761 huérfanos |
| inv_cat.id_itm | inv_itm_precio.id_invitm | 1649 / 1382 | 1438 / 405 | 1098 | 1 | 0 | ningún lado es único: no es llave foránea |
| inv_itm.id_presentacion | lot_prod.id_presentacion | 261 / 31 | 3338 / 31 | 0 | 0 | 0 | ningún lado es único: no es llave foránea |
| lot_plantilla.id_plantilla | lot_lot.z_id_receta | 409 / 409 | 0 / 0 | 409 | 0 | 0 | sin datos |
| pofactura.id_prov | prov_userinfo.id_prov | 10714 / 338 | 0 / 0 | 10714 | 0 | 0 | sin datos |
| rep_vent.id_repvent | rep_vent_userinfo.id_repvent_v0_25_1 | 25 / 25 | 0 / 0 | 25 | 0 | 0 | sin datos |
| sat_unit.idu_satunit | sat_unit_userinfo.idu_satunit | 2418 / 2418 | 9 / 3 | 2415 | 0 | 0 | padre a, sin huérfanos |
| lot_prod.id_lot | ventaitm.tasa_comision_v0_23_1r | 3338 / 2493 | 58402 / 2 | 3335 | 58400 | 0 | ningún lado es único: no es llave foránea |
| cliente.g_isfacturado | venta.cfdi_isfacturado_pendiente | 1273 / 1 | 17445 / 2 | 0 | 64 | 0 | ningún lado es único: no es llave foránea |
| venta.link_facturado | venta.cfdi_isfacturado_pendiente | 17445 / 1 | 17445 / 2 | 0 | 64 | 0 | ningún lado es único: no es llave foránea |
| cliente.g_fechahoy | venta.saldo_fechalimitepago | 1267 / 162 | 17391 / 2062 | 16 | 15335 | 0 | ningún lado es único: no es llave foránea |
| inv_itm.id_invitm | api_googledriveitm.data_isbinvitmphoto | 1366 / 1366 | 15 / 15 | 1351 | 0 | 0 | uno a uno con huérfanos |
| ventaitm.id_invitm | api_googledriveitm.data_isbinvitmphoto | 59265 / 423 | 15 / 15 | 56093 | 11 | 0 | padre b, 56093 huérfanos |
| asunto_mensaje.idu_asunto_v0_25_1 | asunto_user.idu_asunto_v0_25_1 | 53977 / 1233 | 3389 / 1183 | 2374 | 75 | 0 | ningún lado es único: no es llave foránea |
| asunto.idu_asunto_v0_25_1 | asunto_userinfo.idu_asunto_v0_25_1 | 1299 / 1299 | 0 / 0 | 1299 | 0 | 0 | sin datos |
| lot_bitproduct.id_lot | barril_bitacora.bitonly_id_lot_prodterminado | 713 / 407 | 145493 / 349 | 92 | 232 | 0 | ningún lado es único: no es llave foránea |
| barril_bitacora.is_real_bitacora | barril_bitacora.active_linkreal | 145493 / 2 | 145493 / 1 | 14008 | 0 | 0 | ningún lado es único: no es llave foránea |
| barril_bitacora.is_real_bitacora | barril_bitacora.active_linkbitacora | 145493 / 2 | 145493 / 1 | 14008 | 0 | 0 | ningún lado es único: no es llave foránea |
| lot_bitprep.id_invitm | barril_bitacora.active_id_invitmid_v0_19_0 | 9 / 8 | 145493 / 76 | 9 | 145493 | 0 | ningún lado es único: no es llave foránea |
| lot_bitprep.id_lot | barril_bitacora.bitonly_id_lot_insumo_v0_19_0 | 760 / 717 | 225 / 14 | 716 | 13 | 0 | ningún lado es único: no es llave foránea |
| lot_instruct.id_lot | barril_bitacora.bitonly_id_lot_insumo_v0_19_0 | 487019 / 2571 | 225 / 14 | 263919 | 0 | 0 | ningún lado es único: no es llave foránea |
| lot_instruct.id_invitm | barril_bitacora.active_id_invitmid_v0_19_0 | 235940 / 277 | 145493 / 76 | 34316 | 67822 | 0 | ningún lado es único: no es llave foránea |
| lot_bitevento.id_invitm | barril_bitacora.active_id_invitmid_v0_19_0 | 5653 / 4 | 145493 / 76 | 96 | 80472 | 0 | ningún lado es único: no es llave foránea |
| lot_bitevento.id_lot | barril_bitacora.bitonly_id_lot_insumo_v0_19_0 | 5660 / 1068 | 225 / 14 | 5646 | 2 | 0 | ningún lado es único: no es llave foránea |
| lot_lot.id_lot | barril_bitacora.bitonly_id_lot_insumo_v0_19_0 | 2547 / 2547 | 225 / 14 | 2534 | 12 | 0 | padre a, 12 huérfanos |
| ventaitm.id_venta | barril_bitacora.active_id_venta | 59265 / 17428 | 145493 / 4716 | 43440 | 119489 | 0 | ningún lado es único: no es llave foránea |
| barril.idu_barril | barril_userinfo_v0_19_0.idu_barril_v0_19_0 | 2051 / 2051 | 0 / 0 | 2051 | 0 | 0 | sin datos |
| calevento.idu_calevento | calevento_userinfo.idu_evento_v0_21_3_4 | 5655 / 5655 | 20 / 17 | 5639 | 1 | 0 | padre a, 1 huérfanos |
| contbanco.id_node_v0_17_0 | cliente_contact.whatapp_html_temp_v0_24_5r | 31 / 6 | 0 / 0 | 31 | 0 | 0 | sin datos |
| venta.id_cliente | cliente_contact.id_cliente | 17430 / 888 | 2077 / 1153 | 0 | 387 | 0 | ningún lado es único: no es llave foránea |
| cliente.id_cliente | cliente_select.id_empleado | 1273 / 1273 | 0 / 0 | 1273 | 0 | 0 | sin datos |
| cliente.id_cliente | cliente_select.id_cliente | 1273 / 1273 | 0 / 0 | 1273 | 0 | 0 | sin datos |
| cliente_contact.idu_contacto | cliente_contact_userinfo.idu_clientecontact | 2077 / 2059 | 0 / 0 | 2077 | 0 | 0 | sin datos |
| contbanco.id_banco | contbanco_itmcred.id_banco_v0_22_1 | 31 / 31 | 0 / 0 | 31 | 0 | 0 | sin datos |
| contbanco.id_banco | contbanco_userinfo.id_banco_v0_17_0 | 31 / 31 | 0 / 0 | 31 | 0 | 0 | sin datos |
| contegreso_clitms.id_egreso_v0_22_1 | contegreso_userinfo.id_egreso_v0_22_1 | 0 / 0 | 0 / 0 | 0 | 0 | 0 | sin datos |
| contegreso_clitms.idu_user_v0_22_1 | contegreso_userinfo.idu_user_v0_22_1 | 1 / 1 | 0 / 0 | 1 | 0 | 0 | sin datos |
| venta.saldo_ispendiente_cobrado_nocobrar_cancelado | contingreso.cfdinotacredorcargo_seriefolio_v0_20_2r | 17381 / 4 | 6473 / 6218 | 1739 | 6282 | 0 | ningún lado es único: no es llave foránea |
| cliente_contact.id_cliente | contingreso.concil_id_cliente | 2077 / 1153 | 18145 / 866 | 429 | 0 | 0 | ningún lado es único: no es llave foránea |
| devo.id_devo_v0_24_1 | devo_userinfo.id_devo | 4 / 4 | 12 / 5 | 0 | 2 | 0 | padre a, 2 huérfanos |
| ventaitm.id_venta | devoitm.id_venta_v0_24_1 | 59265 / 17428 | 9 / 4 | 59246 | 0 | 0 | ningún lado es único: no es llave foránea |
| venta.idu_price | inv_itm_precio.idu_price | 15806 / 22 | 1438 / 27 | 278 | 442 | 0 | ningún lado es único: no es llave foránea |
| inv_itm.id_invitm | inv_itm_user_info.id_invitm_v0_21_1 | 1366 / 1366 | 0 / 0 | 1366 | 0 | 0 | sin datos |
| barril.zdepv0_19_0is_vacio_lleno_otradb_concliente_perdido_rutaclie_f7 | lot_prod.secret_link_envaselleno | 2053 / 1 | 3338 / 1 | 2053 | 3338 | 0 | ningún lado es único: no es llave foránea |
| barril.zdepv0_19_0is_vacio_lleno_otradb_concliente_perdido_rutaclie_f7 | lot_prod.secret_link_envase_otradb | 2053 / 1 | 3338 / 1 | 2053 | 3338 | 0 | ningún lado es único: no es llave foránea |
| lot_bitevento.idu_eventoitm_derecetanounico | lot_bitevento.idu_eventoitm_quefuesustituido | 5665 / 1623 | 0 / 0 | 5665 | 0 | 0 | sin datos |
| lot_bitprep.idu_prepitm_derecetanounico | lot_bitprep.idu_prepitm_quefuesustituido | 9 / 9 | 0 / 0 | 9 | 0 | 0 | sin datos |
| barril_bitacora.id_presentacion | lot_bitproduct.id_presentacion | 145493 / 13 | 641 / 11 | 88 | 60 | 0 | ningún lado es único: no es llave foránea |
| lot_prod.id_presentacion | lot_bitproduct.id_presentacion | 3338 / 31 | 641 / 11 | 1676 | 0 | 0 | ningún lado es único: no es llave foránea |
| lot_prod.id_lot | lot_bitproduct.id_lot | 3338 / 2493 | 713 / 407 | 2219 | 12 | 0 | ningún lado es único: no es llave foránea |
| bodegaitm.id_bodega | lot_lot.id_bodegaalta_v0_18_3 | 945 / 16 | 2494 / 12 | 159 | 43 | 0 | ningún lado es único: no es llave foránea |
| lot_instruct.idu_pasoitm_derecetanounico | lot_instruct.idu_pasoitm_quefuesustituido | 235940 / 17730 | 397 / 127 | 230846 | 0 | 0 | ningún lado es único: no es llave foránea |
| lot_plantilla.id_plantilla | lot_plantilla_user_info.id_plantilla | 409 / 409 | 0 / 0 | 409 | 0 | 0 | sin datos |
| contbanco_useracceso.id_banco | pofactura.id_banco_v0_20_0 | 114 / 26 | 10578 / 20 | 21 | 0 | 0 | ningún lado es único: no es llave foránea |
| pofactura.id_banco_v0_20_0 | pofactura_prvsn.id_banco_v0_18_1 | 10578 / 20 | 0 / 0 | 10578 | 0 | 0 | sin datos |
| pofactura_prvsn.idu_pofacturaprvsn_v0_18_1 | pofactura_prvsn_userinfo.idu_pofactura_prvsn_v0_22_1 | 0 / 0 | 0 / 0 | 0 | 0 | 0 | sin datos |
| inv_itm.id_invitm | pofactura_userinfo.idu_factura | 1366 / 1366 | 1 / 1 | 1365 | 0 | 0 | uno a uno con huérfanos |
| lot_insumo.id_invitm | poitm.id_invitm | 24633 / 460 | 16420 / 1010 | 1365 | 13719 | 0 | ningún lado es único: no es llave foránea |
| inv_itm.z_v0_21_3_2ist_entregado | poitm.z_zv0_21_3_2is_entregado_pendiente | 1366 / 1 | 3513 / 2 | 0 | 2698 | 0 | ningún lado es único: no es llave foránea |
| inv_cat.id_node | prov_tag.id_cat | 2018 / 365 | 1950 / 1027 | 1815 | 1945 | 0 | ningún lado es único: no es llave foránea |
| pofactura.id_prov | prov_tag.id_proveedor | 10714 / 338 | 2347 / 399 | 0 | 64 | 0 | ningún lado es único: no es llave foránea |
| contbanco_itmcred.id_prov_v0_22_1 | prov_useracceso.id_prov | 0 / 0 | 1624 / 398 | 0 | 1624 | 0 | sin datos |
| contegreso.concil_id_prov | prov_useracceso.id_prov | 6718 / 324 | 1624 / 398 | 0 | 268 | 0 | ningún lado es único: no es llave foránea |
| contingreso.concil_id_prov | prov_useracceso.id_prov | 74 / 26 | 1624 / 398 | 0 | 1500 | 0 | ningún lado es único: no es llave foránea |
| lot_plantilla.id_plantilla | receta_prep.id_receta | 409 / 409 | 0 / 0 | 409 | 0 | 0 | sin datos |
| rep_cobranza.id_repcobranza | rep_cobranza_userinfo.id_repcobranza_v0_25_1 | 9 / 9 | 0 / 0 | 9 | 0 | 0 | sin datos |
| report.idu_reporttrunco_v0_21_1_2r | report_userinfo.idu_reportsubtype_v0_21_1_2r | 10 / 10 | 0 / 0 | 10 | 0 | 0 | sin datos |
| report_data.idu_user | report_userinfo.idu_user_v0_21_1_2r | 0 / 0 | 0 / 0 | 0 | 0 | 0 | sin datos |
| report_data.idu_report | report_userinfo.idu_reportsubtype_v0_21_1_2r | 0 / 0 | 0 / 0 | 0 | 0 | 0 | sin datos |
| satcuenta_hist.id_periodo_v0_21_2_1r | satcuenta_hist.g_id_periodoprev_v0_21_2_1r | 10592 / 48 | 241 / 45 | 1101 | 0 | 0 | ningún lado es único: no es llave foránea |
| satcuenta.id_cuenta_v0_21_2_1 | satcuenta_itm.id_cuenta_v0_21_2_1 | 1849 / 1848 | 0 / 0 | 1849 | 0 | 0 | sin datos |
| user.id_userrec | user_userreclistinfo.id_userrec | 33 / 33 | 0 / 0 | 33 | 0 | 0 | sin datos |
| venta.id_venta | venta_userinfo.id_venta | 17431 / 17431 | 0 / 0 | 17431 | 0 | 0 | sin datos |
| ventaitm.idu_ventaitm | ventaitm_userinfo.idu_ventaitm_v0_24_1 | 59266 / 59265 | 0 / 0 | 59266 | 0 | 0 | sin datos |
| barril_bitacora.idu_barril | ventaitm.idu_barril | 145493 / 2061 | 13785 / 1753 | 1183 | 18 | 0 | ningún lado es único: no es llave foránea |
| devoitm.id_invitm_v0_24_1 | ventaitm.id_invitm | 9 / 5 | 59265 / 423 | 0 | 46326 | 0 | ningún lado es único: no es llave foránea |
| api_googledriveitm.f_idu_invitm_v0_27_1 | ventaitm.id_invitm | 16 / 15 | 59265 / 423 | 11 | 56093 | 0 | ningún lado es único: no es llave foránea |
