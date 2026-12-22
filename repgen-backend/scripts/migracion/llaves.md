# Llave propuesta por tabla

Generado por llaves.py con los datos de DEVELOPER.

| Tabla | Filas | Llave | Nota |
|---|---|---|---|
| 0_info | 1 | — | sin campos _id |
| 0_htmlglobal | 1 | — | sin campos _id |
| 0_label | 0 | | tabla vacía |
| 0_role | 16 | idu_role |  |
| gatekeys | 1 | — | sin campos _id |
| pref_almacen | 1 | — | sin campos _id |
| pref_barril | 1 | — | sin campos _id |
| pref_cliente | 1 | — | sin campos _id |
| pref_cont | 1 | — | sin campos _id |
| pref_cont_cpsexpidicion | 2 | idu_cp_v0_27_1 |  |
| pref_invitm | 1 | — | la más cercana: idu_tenent_v0_20_0 (1 vacíos, 0 repetidos) |
| pref_prod | 1 | idu_satunitcont_v0_21_1 | otras únicas: id_bodegaprefaltaproducto, id_bodegaprefbajainsumo |
| pref_repvent | 1 | — | sin campos _id |
| pref_venta | 1 | id_invitm_parareproducirfacturasconsaldo_v0_20_2 | otras únicas: id_invitm_paracierresaldosmenores_v0_22_1 |
| tutuorial_itm | 3 | — | la más cercana: idu_legible_record_v0_23_1 (0 vacíos, 2 repetidos) |
| admin_viewer | 0 | | tabla vacía |
| api_factura_serie | 19 | id_serie |  |
| api_googledriveitm | 20887 | — | la más cercana: idu_docprimarykey_v0_23_1 (1 vacíos, 0 repetidos) |
| api_googlemaps | 1 | — | la más cercana: idu_tenant_v0_25_2 (1 vacíos, 0 repetidos) |
| api_googleworkspace | 1 | — | la más cercana: idu_tenent_v0_23_1 (1 vacíos, 0 repetidos) |
| api_configreporte | 11 | id_configrec |  |
| api_fmbackendacceso | 0 | | tabla vacía |
| apis | 1 | — | sin campos _id |
| asunto_mensaje | 54125 | idu_mensaje |  |
| asunto_task | 10276 | idu_task |  |
| asunto_user | 3389 | — | la más cercana: idu_asunto_v0_25_1 (0 vacíos, 2206 repetidos) |
| asunto_userinfo | 0 | | tabla vacía |
| asunto | 1299 | idu_asunto_v0_25_1 |  |
| barril_bitacora | 145493 | idu_bitacora |  |
| barril_userinfo_v0_19_0 | 0 | | tabla vacía |
| barril | 2053 | — | la más cercana: idu_barril (2 vacíos, 0 repetidos) |
| bodega_userinfo | 0 | | tabla vacía |
| bodega | 28 | id_bodega |  |
| bodegaitm | 945 | — | la más cercana: idu_poitm (165 vacíos, 52 repetidos) |
| bodegaitm_hist | 41350 | — | la más cercana: idu_poitm (11417 vacíos, 26922 repetidos) |
| calendar | 1 | — | sin campos _id |
| calevento | 5655 | idu_calevento |  |
| calevento_bitacora | 0 | | tabla vacía |
| calevento_userinfo | 20 | — | sin campos _id |
| cliente_addenda | 18 | idu_addenda |  |
| cliente_banco | 0 | | tabla vacía |
| cliente_classify1 | 17 | idu_classify1 |  |
| cliente_classify2 | 30 | idu_classify2 |  |
| cliente_classify3 | 4 | idu_classify3 |  |
| cliente_classify4 | 16 | idu_classify4 |  |
| cliente_contact | 2078 | — | la más cercana: idu_contacto (1 vacíos, 18 repetidos) |
| cliente_contact_userinfo | 0 | | tabla vacía |
| cliente_red | 0 | | tabla vacía |
| cliente_select | 0 | | tabla vacía |
| cliente_status3d | 7479 | — | la más cercana: id_cliente_v0_25_1 (0 vacíos, 6326 repetidos) |
| cliente_userinfo | 0 | | tabla vacía |
| cliente | 1273 | id_cliente |  |
| contbanco | 31 | id_banco |  |
| contbanco_itm | 27407 | — | la más cercana: id_bancoitm (0 vacíos, 1 repetidos) |
| contbanco_itmcred | 0 | | tabla vacía |
| contbanco_itmimport_landing | 0 | | tabla vacía |
| contbanco_useracceso | 114 | — | la más cercana: id_banco (0 vacíos, 88 repetidos) |
| contbanco_userinfo | 0 | | tabla vacía |
| contegreso | 8344 | id_egreso |  |
| contegreso_clitms | 1 | idu_clitms_v0_22_1 | otras únicas: idu_user_v0_22_1 |
| contegreso_itm | 11405 | idu_egreso_itm |  |
| contegreso_userinfo | 0 | | tabla vacía |
| contingreso | 19887 | id_ingreso |  |
| contingreso_clitms | 2 | idu_clitms_v0_22_1 | otras únicas: idu_user_v0_22_1 |
| contingreso_itm | 20742 | — | la más cercana: idu_ingreso_itm (5 vacíos, 0 repetidos) |
| contingreso_itmcfdicancelados | 992 | — | la más cercana: idu_satmotivocancelacion (0 vacíos, 989 repetidos) |
| devo_userinfo | 12 | — | la más cercana: idu_user (0 vacíos, 6 repetidos) |
| devo | 4 | id_devo_v0_24_1 | otras únicas: id_cliente_0_24_1, id_ventarelate_v0_24_1 |
| devoitm | 9 | idu_devoitm_v0_24_1 | otras únicas: idu_ventaitm_v0_24_1 |
| flete | 1282 | id_flete |  |
| fleteitm | 29463 | idu_fleteitm |  |
| inv_cat | 2020 | — | la más cercana: id_cat (2 vacíos, 0 repetidos) |
| inv_cat_user_info | 0 | | tabla vacía |
| inv_itm | 1366 | id_invitm |  |
| inv_itm_class1 | 19 | idu_classify1_v0_20_0 |  |
| inv_itm_class2 | 23 | idu_classify2_v0_20_0 |  |
| inv_itm_class3 | 13 | idu_classify3_v0_20_0 |  |
| inv_itm_class4 | 55 | idu_classify4_v0_20_0 |  |
| inv_itm_precio | 1438 | — | la más cercana: id_invitm (0 vacíos, 1033 repetidos) |
| inv_itm_user_info | 0 | | tabla vacía |
| inv_presentacion | 58 | id_presentacion |  |
| inv_presentacion_user_info | 0 | | tabla vacía |
| inv_price_list | 31 | idu_price |  |
| lot_bitconsumible | 17532 | — | la más cercana: id_lot (0 vacíos, 14985 repetidos) |
| lot_bitevento | 5665 | — | la más cercana: idu_eventoitm_derecetanounico (0 vacíos, 4042 repetidos) |
| lot_bitinsumo | 31956 | — | la más cercana: idu_bitinsumodesdereceta_nounico (0 vacíos, 29533 repetidos) |
| lot_bitprep | 760 | — | la más cercana: id_lot (0 vacíos, 43 repetidos) |
| lot_bitproduct | 718 | — | la más cercana: idu_bitproduct (0 vacíos, 76 repetidos) |
| lot_insumo | 24633 | — | la más cercana: idu_lotinsumo_v0_19_0 (0 vacíos, 17 repetidos) |
| lot_prod | 3338 | idu_lotprod |  |
| lot_lot | 2547 | id_lot |  |
| lot_instruct | 487019 | — | la más cercana: idu_pasoitm_derecetanounico (251079 vacíos, 218210 repetidos) |
| lot_plantilla | 409 | id_plantilla |  |
| lot_plantilla_user_info | 0 | | tabla vacía |
| lot_proceso_cat | 79 | idu_proceso |  |
| lot_proceso_user_info | 0 | | tabla vacía |
| lot_serie_cat | 551 | idu_serie_v0_28_1 |  |
| lot_serie_user_info | 0 | | tabla vacía |
| po | 9928 | id_po |  |
| pofactura | 10714 | idu_pofactura |  |
| pofactura_prvsn | 0 | | tabla vacía |
| pofactura_prvsn_userinfo | 0 | | tabla vacía |
| pofactura_userinfo | 1 | idu_factura | otras únicas: idu_user |
| poimpuesto_itm | 0 | | tabla vacía |
| poitm | 16420 | idu_poitm |  |
| prov_banco | 171 | idu_provbanco |  |
| prov_contact | 331 | — | la más cercana: id_proveedor (0 vacíos, 80 repetidos) |
| prov_grupo | 0 | | tabla vacía |
| prov_tag | 2347 | — | la más cercana: id_cat (397 vacíos, 923 repetidos) |
| prov_useracceso | 1624 | — | la más cercana: id_prov (0 vacíos, 1226 repetidos) |
| prov_userinfo | 0 | | tabla vacía |
| prov | 398 | id_prov |  |
| receta_consumible | 0 | | tabla vacía |
| receta_elab | 28 | — | la más cercana: idu_paso (7 vacíos, 0 repetidos) |
| receta_evento | 1 | idu_satunit | otras únicas: id_receta, id_invitm, id_catnode, idu_evento |
| receta_insumos | 16 | idu_recinsumo |  |
| receta_prep | 0 | | tabla vacía |
| rep_almacen | 14 | id_repalmacen | otras únicas: id_userrec |
| rep_cobranza | 9 | id_repcobranza | otras únicas: id_userrec |
| rep_cobranza_userinfo | 0 | | tabla vacía |
| rep_comp | 26 | id_repcomp | otras únicas: id_userrec |
| rep_context | 9 | id_repcontext_v0_21_3_1 |  |
| rep_genvent_userinfo | 0 | | tabla vacía |
| rep_prod | 15 | id_repprod | otras únicas: id_empleado |
| rep_vent_userinfo | 0 | | tabla vacía |
| rep_vent | 25 | id_repvent | otras únicas: id_userrec |
| report_cat | 0 | | tabla vacía |
| report_data | 0 | | tabla vacía |
| report_headerurls | 28 | idu_reporteheader |  |
| report_userinfo | 0 | | tabla vacía |
| report | 10 | — | sin campos _id |
| report_config | 0 | | tabla vacía |
| sat_cfdi_cancelmotivos | 4 | idu_clave_v0_18_0 |  |
| sat_forma_pago | 22 | idu_formapago |  |
| sat_metodo_pago | 2 | idu_metodopago |  |
| sat_moneda | 178 | idu_tipomoneda |  |
| sat_ps | 56727 | — | la más cercana: id_claveps (4226 vacíos, 0 repetidos) |
| sat_regfiscal_v0_18_1 | 25 | — | la más cercana: id_regfiscal_v0_18_1 (0 vacíos, 2 repetidos) |
| sat_tipo_relacion | 14336 | — | la más cercana: idu_tiporelacion_v0_22_4 (0 vacíos, 14329 repetidos) |
| sat_unit | 2659 | — | la más cercana: idu_satunit (241 vacíos, 0 repetidos) |
| sat_unit_userinfo | 9 | — | la más cercana: idu_user (0 vacíos, 3 repetidos) |
| sat_uso_cfdi | 24 | idu_uso_cfdi |  |
| satcuenta | 1851 | — | la más cercana: id_cuenta_v0_21_2_1 (2 vacíos, 1 repetidos) |
| satcuenta_hist | 10592 | — | la más cercana: id_cuenta_v0_21_2_1r (0 vacíos, 10125 repetidos) |
| satcuenta_itm | 0 | | tabla vacía |
| satcuenta_periodo | 54 | — | la más cercana: id_periodo_bit (6 vacíos, 0 repetidos) |
| satcuenta_userinfo | 0 | | tabla vacía |
| user_role | 528 | — | la más cercana: id_userrec (0 vacíos, 495 repetidos) |
| user_statusinfo | 0 | | tabla vacía |
| user_userreclistinfo | 0 | | tabla vacía |
| user | 42 | — | la más cercana: id_userrec (9 vacíos, 0 repetidos) |
| venta_userinfo | 0 | | tabla vacía |
| venta | 17445 | — | la más cercana: id_venta (14 vacíos, 0 repetidos) |
| ventadash | 21 | idu_user_v0_23_1 |  |
| ventadash_config_bodega | 0 | | tabla vacía |
| ventadash_config_classify1 | 0 | | tabla vacía |
| ventadash_config_classify2 | 0 | | tabla vacía |
| ventadash_config_classify3 | 0 | | tabla vacía |
| ventadash_config_classify4 | 0 | | tabla vacía |
| ventadash_config_cliente | 0 | | tabla vacía |
| ventadash_config_repvent | 24 | — | la más cercana: idu_user_v0_23_1 (0 vacíos, 16 repetidos) |
| ventadash_result | 113 | — | la más cercana: idu_user_v0_23_1 (0 vacíos, 92 repetidos) |
| ventadash_resultdisplay | 113 | — | la más cercana: idu_user_v0_23_1 (0 vacíos, 92 repetidos) |
| ventaitm_masfrequent | 0 | | tabla vacía |
| ventaitm_userinfo | 0 | | tabla vacía |
| ventaitm | 59266 | — | la más cercana: idu_ventaitm (0 vacíos, 1 repetidos) |
| zsubv0_11_1prov_pref | 0 | | tabla vacía |
