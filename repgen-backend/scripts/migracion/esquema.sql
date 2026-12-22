-- Generado por e2-generar-esquema.py. No editar a mano.
CREATE SCHEMA IF NOT EXISTS espejo;

-- _0._INFO (ocurrencia OData: _0._INFO) · 53 campos, 82 fuera
CREATE TABLE IF NOT EXISTS espejo."0_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "company_fiscal_isbpuedentimbrarremisiones_v0_26_1r" numeric,
  "company_address_nombrecomcercial" text,
  "company_address_calle1" text,
  "company_address_colonia" text,
  "company_address_delegation" text,
  "company_address_city" text,
  "company_address_edo" text,
  "company_fiscal_cp" text,
  "company_address_telefono" text,
  "company_address_emailparareportes" text,
  "company_banco_banconombre" text,
  "company_banco_clabe" text,
  "company_banco_numcuenta" text,
  "company_fiscal_razonsocial" text,
  "company_fiscal_rfc" text,
  "temp_versiesonserver_v0_22_1" text,
  "text_placeholder_noborrar_usedinstartup" text,
  "company_fiscal_id_regimenfiscal" numeric,
  "company_fiscal_csd" text,
  "version" text,
  "server12am_fechalastsuccessfulrun" date,
  "bug_trapaggregate" text,
  "patch_currentfunction_name_v0_19_0" text,
  "patch_currentfunction_timestart_v0_19_0" timestamp,
  "patch_currentfunction_index_v0_19_0" numeric,
  "patch_update_totalfunctionsnumber_v0_19_0" numeric,
  "patch_progreso_tasa_v0_19_0" numeric,
  "patch_updateis_enprogreso_completed_v0_19_0" text,
  "patch_update_timestart_v0_19_0" timestamp,
  "patch_progreso_timestart_v0_19_0" timestamp,
  "patch_currentfunction_totalrecords_v0_19_0" numeric,
  "patch_progreso_currentrecordnumber_v0_19_0" numeric,
  "patch_currentfunction_deltatasaupdateinterval_v0_19_0" numeric,
  "patch_progreso_timeelapsedprev_v0_19_0" text,
  "patch_update_timeelapsed_v0_19_0" text,
  "patch_currentfunction_timeelapsed_v0_19_0" text,
  "patch_progreso_index_v0_19_0" numeric,
  "patch_progreso_timeaverage_v0_19_0" text,
  "temp_timestampcreated_v0_22_7" timestamp,
  "temp_botonclicked_v0_22_7" text,
  "temp_usercreatedby_v0_22_7" text,
  "company_address_pais" text,
  "company_comext_clavepais_v0_25_3" text,
  "company_comext_claveestado_v0_25_3" text,
  "company_comext_clavemunicipio_v0_25_3" text,
  "company_comext_clavelocalidad_v0_25_3" text,
  "company_comext_clavecolonia_v0_25_3" text,
  "cobranza_blockpedidos_isb_v0_25_3" numeric,
  "cobranza_blockreportes_isb_v0_25_3" numeric,
  "mailer_smtpserver_v0_26_3" text,
  "mailer_smtpuser_v0_26_3" text,
  "mailer_smtppass_v0_26_3" text,
  "cobranza_avisodesaldo_isb_v0_27_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _0.HTMLglobal (ocurrencia OData: _0.HTMLglobal) · 0 campos, 18 fuera
CREATE TABLE IF NOT EXISTS espejo."0_htmlglobal" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _0.LABEL (ocurrencia OData: _0.LABEL) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."0_label" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_link" text,
  "serial" numeric,
  "idu_session" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _0.ROLE (ocurrencia OData: _0.ROLE) · 3 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."0_role" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_role" text,
  "role_name" text,
  "role_description" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _gateKeys (ocurrencia OData: _gateKeys) · 8 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."gatekeys" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "tenentidu" text,
  "cont_bancoitm_isbcheckedout" numeric,
  "cont_egreso_isbcheckedout" numeric,
  "cont_ingreso_isbcheckedout" numeric,
  "contbanco_itmimport_isbcheckedout" numeric,
  "venta_isbcheckedout" numeric,
  "lote_isbcheckedout" numeric,
  "devo_isbcheckedout" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.ALMACEN (ocurrencia OData: _pref.ALMACEN) · 1 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_almacen" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "setrastreablefolioenareade_nota_almacen" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.BARRIL (ocurrencia OData: _pref.BARRIL) · 8 campos, 6 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_barril" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "dias_rojo" numeric,
  "isbdefault_1scan0manual" numeric,
  "label_isbincluded_codigobarra" numeric,
  "label_isbincluded_pesovacio" numeric,
  "label_isbincluded_pesolleno" numeric,
  "label_isbincluded_contenido" numeric,
  "label_isbincluded_logo" numeric,
  "label_type" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.CLIENTE (ocurrencia OData: _pref.CLIENTE) · 14 campos, 30 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_cliente" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "clientemostrador_email1_v0_20_1r" text,
  "zsubenprefcont_v0_21_3_2clientemostrador_rfc" text,
  "facturacom_uid_clientemostradornational" text,
  "fiscal_isbnodesglosarieps_v0_20_0" numeric,
  "classify1_name_v0_20_0" text,
  "classify2_name_v0_20_0" text,
  "classify3_name_v0_20_0" text,
  "classify4_name_v0_20_0" text,
  "classify1_isbobligatorio_v0_20_0" numeric,
  "classify2_isbobligatorio_v0_20_0" numeric,
  "classify3_isbobligatorio_v0_20_0" numeric,
  "classify4_isbobligatorio_v0_20_0" numeric,
  "credit_startdias_timbre_arepartos_v0_24_1" text,
  "facturacom_uid_clientemostradorextranjero_v0_25_3" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.CONT (ocurrencia OData: _pref.CONT) · 26 campos, 22 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_cont" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "satcuenta_0s_lvl2_v0_21_2_1" text,
  "inv_itm_id_ivatraslado" numeric,
  "inv_itm_id_iepstraslado" numeric,
  "inv_itm_id_isrretenido" numeric,
  "prov_id_proveedor_sat" numeric,
  "satcuenta_0s_lvl4_v0_21_2_1" text,
  "inv_itm_id_ivamonto_v0_20_2r" numeric,
  "inv_itm_id_iepsmonto_v0_20_2r" numeric,
  "satcuenta_delimiter_v0_21_2_1r" text,
  "satcuenta_0s_lvl1_v0_21_2_1" text,
  "satcuenta_0s_lvl3_v0_21_2_1" text,
  "0_isb_sistemafiscal_timbrarconsat" numeric,
  "po_factura_cfdimarginerror" numeric,
  "inv_itm_id_ivaretenido_v0_18_1" numeric,
  "tasa_isr_v0_18_1" numeric,
  "satcuenta_0s_lvl5_v0_21_2_1" text,
  "satcuenta_0s_lvl6_v0_21_2_1" text,
  "satcuenta_0s_lvl7_v0_21_2_1" text,
  "satcuenta_display_v0_21_2_1" text,
  "satcuenta_isb_fijolvl4_v0_21_2_1" numeric,
  "satcuenta_isb_fijolvl5_v0_21_2_1" numeric,
  "satcuenta_isb_fijolvl6_v0_21_2_1" numeric,
  "satcuenta_isb_fijolvl7_v0_21_2_1" numeric,
  "satcuenta_runchecksumpercent_dev_v0_21_2_1" numeric,
  "inv_itm_id_isrporcoeficiente_v0_22_7" numeric,
  "venta_emailsend_timbre_arepartos_solomanual_v0_24_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.CONT_CPsExpidicion (ocurrencia OData: _pref.CONT_CPsExpidicion) · 3 campos, 5 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_cont_cpsexpidicion" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_cp_v0_27_1" text,
  "expecicion_cp_v0_27_1" numeric,
  "expecicion_nombre_v0_27_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.invITM (ocurrencia OData: _pref.invITM) · 5 campos, 5 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_invitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tenent_v0_20_0" text,
  "classify1_name_v0_20_0" text,
  "classify2_name_v0_20_0" text,
  "classify3_name_v0_20_0" text,
  "classify4_name_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.PROD (ocurrencia OData: _pref.PROD) · 4 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_prod" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tenent" text,
  "id_bodegaprefaltaproducto" numeric,
  "id_bodegaprefbajainsumo" numeric,
  "idu_satunitcont_v0_21_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.repVENT (ocurrencia OData: _pref.repVENT) · 7 campos, 46 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_repvent" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "pref_statextend_intentosmax" numeric,
  "pref_statpasivo_diascooloff" numeric,
  "pref_statextend_diasextraporseg" numeric,
  "pref_statactive_diasporventa" numeric,
  "pref_statactive_ventamontomin" numeric,
  "prefcomission_tasa" numeric,
  "prefcomission_issin_venta_cobranza" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _pref.VENTA (ocurrencia OData: _pref.VENTA) · 6 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."pref_venta" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "isb_frenarventasconsaldovencidoenareacaptura_v0_26_3r" numeric,
  "isb_autosetrastreablefolioaingresaritm" numeric,
  "isb_nextfoliofindenprocesso_v0_20_2r" numeric,
  "id_invitm_parareproducirfacturasconsaldo_v0_20_2" numeric,
  "id_invitm_paracierresaldosmenores_v0_22_1" numeric,
  "isb_pasarventasaalmacensintimbrarprimero_v0_26_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- _tutuorial.ITM (ocurrencia OData: _tutuorial.ITM) · 5 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."tutuorial_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_legible_record_v0_23_1" text,
  "url1_v0_23_1" text,
  "descripcion_v0_23_1" text,
  "tags_v0_23_1" text,
  "nombre_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- Admin_Viewer (ocurrencia OData: Admin_Viewer) · 0 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."admin_viewer" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api.FACTURA_SERIE (ocurrencia OData: api.FACTURA_SERIE) · 8 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."api_factura_serie" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_serie" numeric,
  "serie_name" text,
  "serie_type" text,
  "isb_defaultcomplementopago" numeric,
  "isb_defaultfactura" numeric,
  "isb_defaultnotacredito_v0_17_0" numeric,
  "serie_descripcion_v0_20_0" text,
  "isb_defaultfacturavalidardatos_v0_20_0" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api.googleDriveITM (ocurrencia OData: api.googleDriveITM) · 17 campos, 21 fuera
CREATE TABLE IF NOT EXISTS espejo."api_googledriveitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_userrec_creado_v0_23_1" numeric,
  "idu_docprimarykey_v0_23_1" text,
  "f_id_venta_v0_23_1" numeric,
  "timestampcreated_v0_23_1" timestamp,
  "data_urlengoogledrive_v0_23_1" text,
  "data_descripcion_v0_23_1" text,
  "data_filename_v0_23_1" text,
  "f_idu_pofactura_v0_24_1" text,
  "data_googledriveuuid_v0_24_1" text,
  "f_id_devo_v0_24_1" numeric,
  "f_id_cliente_v0_24_1" numeric,
  "f_idu_asuntotask_v0_25_1" text,
  "f_id_clienteexp_v0_25_2" numeric,
  "data_clienteexpis_contrato_constfiscal_acta_opinion_compdom_f36" text,
  "data_isbpofacturacfdi" numeric,
  "f_idu_invitm_v0_27_1" text,
  "data_isbinvitmphoto" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api.googleMAPS (ocurrencia OData: api.googleMAPS) · 1 campos, 15 fuera
CREATE TABLE IF NOT EXISTS espejo."api_googlemaps" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tenant_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api.googleWORKSPACE (ocurrencia OData: api.googleWORKSPACE) · 9 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."api_googleworkspace" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tenent_v0_23_1" text,
  "google_clienteid" text,
  "google_authcode" text,
  "google_secretkey" text,
  "google_accesstoken" text,
  "google_refreshtoken" text,
  "google_json_response" text,
  "token_timestamp_expires" timestamp,
  "google_redirecturl" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api_configReporte (ocurrencia OData: api_configReporte) · 8 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."api_configreporte" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_configrec" text,
  "idu_userrec" numeric,
  "configreporte_idreporte" text,
  "configreporte_nombre" text,
  "configreporte_columnsjson" text,
  "configreporte_esdefault" numeric,
  "configreporte_fechacreacion" numeric,
  "configreporte_fechamodificacion" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- api_FMbackEndAcceso (ocurrencia OData: api_FMbackEndAcceso) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."api_fmbackendacceso" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "tokenuuid" text,
  "id_userrec" text,
  "exp_date" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- APIs (ocurrencia OData: APIs) · 24 campos, 6 fuera
CREATE TABLE IF NOT EXISTS espejo."apis" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "facturacom_url_cfdi_factura_crear" text,
  "facturacom_url_cliente_crear" text,
  "facturacom_api_key" text,
  "facturacom_secret_key" text,
  "facturacom_plugin" text,
  "facturacom_url_cliente_consultalco" text,
  "host_produccion" text,
  "host_sandbox" text,
  "zrevizarv0_16_0facturacom_production_api_key" text,
  "zrevizarv0_16_0facturacom_sandbox_secret_key" text,
  "zrevizarv0_16_0facturacom_production_secret_key" text,
  "facturacom_url_serie_list" text,
  "facturacom_url_cfdi_cancel" text,
  "facturacom_url_rfc_emisor" text,
  "facturacom_url_cfdi_descargarxml" text,
  "facturacom_url_cfdi_xml_enviar" text,
  "facturacom_url_cfdi_complementopago_crear_production" text,
  "facturacom_url_cfdi_complementopago_crear_sandbox" text,
  "facturacom_url_cliente_update" text,
  "facturacom_url_cfdi_enviar" text,
  "googlemaps_api_key" text,
  "isb_sandbox_activado_v0_25_2" numeric,
  "facturoporti_token_v0_25_3" text,
  "facturoporti_pass_v0_25_3" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- asunto.MENSAJE (ocurrencia OData: asunto.MENSAJE) · 14 campos, 42 fuera
CREATE TABLE IF NOT EXISTS espejo."asunto_mensaje" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "f_id_venta" numeric,
  "texto" text,
  "created_timestamp" timestamp,
  "idu_mensaje" text,
  "created_chart_chartcoordsemx" numeric,
  "created_chart_chartcoordsemy" numeric,
  "created_chart_coorddiax" numeric,
  "created_chart_chartcoorddiay" numeric,
  "idu_asunto_v0_25_1" text,
  "idu_task_v0_25_1" text,
  "id_userrec_v0_25_1" numeric,
  "f_id_ingreso" numeric,
  "f_idu_googledriveitm_v0_25_1" text,
  "placeholderforportalrows_vacio_v0_25_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- asunto.TASK (ocurrencia OData: asunto.TASK) · 29 campos, 15 fuera
CREATE TABLE IF NOT EXISTS espejo."asunto_task" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "due_fecha" date,
  "idu_task" text,
  "due_is_rep_revisar_cksum_v0_28_1" text,
  "idu_asunto_v0_25_1" text,
  "id_userrec_emisor_v0_25_1" numeric,
  "id_userrec_receptor_v0_25_1" numeric,
  "created_timestamp_v0_25_1" timestamp,
  "created_fecha_v0_25_1" date,
  "due_mes_v0_25_1" numeric,
  "due_ano_v0_25_1" numeric,
  "due_calendargrid_x_v0_25_1" numeric,
  "due_calendargrid_y_v0_25_1" numeric,
  "cumplido_fecha_v0_25_1" date,
  "cumplido_timestamp_v0_25_1" timestamp,
  "task_nombre_v0_25_1" text,
  "cumplir_isb_escribirtexto_v0_25_1" numeric,
  "cumplir_isb_genotratask_v0_25_1" numeric,
  "cumplir_isb_subirdrivedoc_v0_25_1" numeric,
  "cumplir_isb_hacercheckin_v0_25_1" numeric,
  "cumplir_checkincode_v0_25_1" text,
  "isseggeneralde_keys_repventa_repcobranza_v0_25_1" text,
  "z_rep_id_v0_25_1" text,
  "timestamp_ultimaleido_receptor_v0_25_1" timestamp,
  "timestamp_ultimaleido_emisor_v0_25_1" timestamp,
  "placeholderforportals_vacio_v0_25_1" text,
  "timestamp_ultimamsg_v0_25_1" timestamp,
  "cumplido_isb_v0_25_1" numeric,
  "cumplido_chartvalue_x_v0_25_1" numeric,
  "cumplido_chartvalue_y_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- asunto.USER (ocurrencia OData: asunto.USER) · 4 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."asunto_user" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_asunto_v0_25_1" text,
  "id_userrec_v0_25_1" numeric,
  "timestamp_lastread_v0_25_1" timestamp,
  "isb_asuntoadmin_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- asunto.userINFO (ocurrencia OData: asunto.userINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."asunto_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_25_1" text,
  "idu_asunto_v0_25_1" text,
  "levenpercentsimilar_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ASUNTO_ (ocurrencia OData: ASUNTO_) · 7 campos, 16 fuera
CREATE TABLE IF NOT EXISTS espejo."asunto" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "timestamp_ultimamsgchat_v0_25_1" timestamp,
  "idu_asunto_v0_25_1" text,
  "tematype_cliente_grupo_dm_venta_v0_25_1" text,
  "asunto_nombre_v0_25_1" text,
  "placeholderforportals_vacio_v0_25_1" text,
  "dm_userrecid_integrante01_v0_25_1" numeric,
  "dm_userrecid_integrante02_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- barril.BITACORA (ocurrencia OData: barril.BITACORA) · 34 campos, 18 fuera
CREATE TABLE IF NOT EXISTS espejo."barril_bitacora" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_barril" text,
  "fecha_timestamp" timestamp,
  "active_id_venta" numeric,
  "active_id_cliente" numeric,
  "bitonly_id_lot_prodterminado" numeric,
  "updated_user_v0_24_1r" text,
  "updated_botonylayout_v0_24_1r" text,
  "listo_fecha" date,
  "listo_isb" numeric,
  "paso_fechastart" date,
  "vuelta_recibirfecha" date,
  "vuelta_count" numeric,
  "id_presentacion" numeric,
  "idu_bitacora" text,
  "is_real_bitacora" text,
  "active_linkreal" text,
  "active_linkbitacora" text,
  "active_id_bodega" numeric,
  "active_id_flete" numeric,
  "zsubporiduv0_19_0active_id_po_v0_19_0" numeric,
  "active_id_invitmid_v0_19_0" numeric,
  "perdido_isb_v0_19_0" numeric,
  "status_display_soloporreferencia_v0_19_0" text,
  "limpio_isb_v0_19_0" numeric,
  "limpio_fecha_v0_19_0" date,
  "active_idu_lotprod_v0_19_0" text,
  "active_idu_poitm_v0_19_0" text,
  "isb_showinbitacoraportal_v0_19_0" numeric,
  "bitonly_isbgrabadotambienenreal_v0_19_0" numeric,
  "bitonly_id_lot_insumo_v0_19_0" numeric,
  "bitonly_idu_lotinsumo_v0_19_0" text,
  "bitonly_isbyanoperdido_v0_19_0" numeric,
  "bitonly_isbnuevo_v0_19_0" numeric,
  "active_idu_devoitm_v0_24_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- barril.userINFO|v0.19.0 (ocurrencia OData: barril.userINFO|v0.19.0) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."barril_userinfo_v0_19_0" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_barril_v0_19_0" text,
  "idu_user_v0_19_0" text,
  "isbselected_v0_19_0" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- BARRIL_ (ocurrencia OData: BARRIL_) · 31 campos, 112 fuera
CREATE TABLE IF NOT EXISTS espejo."barril" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_barril" text,
  "id_presentacion" numeric,
  "zsubpoiduv19_0active_id_lot" numeric,
  "active_id_venta" numeric,
  "active_id_cliente" numeric,
  "zdepv0_19_0is_vacio_lleno_otradb_concliente_perdido_rutaclie_f7" text,
  "updated_botonylayout_v0_24_1r" text,
  "paso_fechastart" date,
  "updated_user_v0_24_1r" text,
  "listo_isb" numeric,
  "listo_fecha" date,
  "vuelta_recibirfecha" date,
  "link_1" numeric,
  "vueta_count" numeric,
  "pesodisplay_vacio" numeric,
  "pesodisplay_lleno" numeric,
  "paso_diasenestapaso" numeric,
  "vuelta_dias" numeric,
  "active_id_bodega" numeric,
  "active_id_flete" numeric,
  "fecha_adquisicion" date,
  "perdido_isb_v0_19_0" numeric,
  "zsubporiduv19_0active_id_po_v0_19_0" numeric,
  "active_id_invitm_v0_19_0" numeric,
  "status_display_soloporreferencia_v0_19_0" text,
  "limpio_isb_v0_19_0" numeric,
  "limpio_fecha_v0_19_0" date,
  "active_idu_lotprod_v0_19_0" text,
  "active_idu_poitm_v0_19_0" text,
  "etiqueta_fechaultimaimpresion_v0_20_0" date,
  "active_idu_devoitm_v0_24_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- bodega.userINFO (ocurrencia OData: bodega.userINFO) · 8 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."bodega_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "bodega_id" numeric,
  "user_idu" text,
  "isb_showincatalogkeywordselector" numeric,
  "invitm_id" numeric,
  "qty_disponible_v0_19_0" numeric,
  "qty_porllegar_v0_19_0" numeric,
  "qty_isbsinexistencia_v0_19_0" numeric,
  "isb_bodegaidselected_v0_19_0" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- BODEGA_ (ocurrencia OData: BODEGA_) · 14 campos, 32 fuera
CREATE TABLE IF NOT EXISTS espejo."bodega" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_bodega" numeric,
  "bodega_nombre" text,
  "ist_activo_pasivo" text,
  "dir_calle1" text,
  "dir_calle2" text,
  "dir_colonia" text,
  "dir_del" text,
  "dir_ciudad" text,
  "dir_estado" text,
  "dir_cp" text,
  "cont_nombre" text,
  "cont_telefono" text,
  "ist_propio_consignacion" text,
  "id_clienteconsignacion" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- bodegaITM (ocurrencia OData: bodegaITM) · 12 campos, 35 fuera
CREATE TABLE IF NOT EXISTS espejo."bodegaitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_bodega" numeric,
  "id_invitm" numeric,
  "idu_poitm" text,
  "idu_lotprod" text,
  "qty_enbodega_total_escalculadoenedit" numeric,
  "qty_enbodega_apartventa" numeric,
  "qty_enprocesoprod" numeric,
  "qty_enbodega_aparttrans" numeric,
  "qty_poporllegar" numeric,
  "qty_enbodega_disponible" numeric,
  "transactionregistrado_isb_v0_25_2" numeric,
  "transactionregistrado_fechastart_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- bodegaItm.HIST (ocurrencia OData: bodegaItm.HIST) · 8 campos, 16 fuera
CREATE TABLE IF NOT EXISTS espejo."bodegaitm_hist" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "qty_enbodega_v0_21_3_2" numeric,
  "qty_poporllegar_v0_21_3_2r" numeric,
  "id_periodobit" numeric,
  "id_invitm" numeric,
  "idu_lotprod" text,
  "idu_poitm" text,
  "qty_enprocesoprod_v0_21_3_2r" numeric,
  "id_bodega" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- CALENDAR_ (ocurrencia OData: CALENDAR_) · 0 campos, 23 fuera
CREATE TABLE IF NOT EXISTS espejo."calendar" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- calEVENTO (ocurrencia OData: calEVENTO) · 13 campos, 9 fuera
CREATE TABLE IF NOT EXISTS espejo."calevento" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "tablekey_prod" text,
  "evento_fecha" date,
  "dia_nombre" text,
  "hora" interval,
  "id_u_foreignrecevento" text,
  "evento_titulo" text,
  "evento_titulo_f8" text,
  "idu_calevento" text,
  "iscompleto_pendiente_null" text,
  "idu_forgeignrec" numeric,
  "id_user_created_v0_21_3_4" text,
  "id_user_assigned_v0_21_3_4" text,
  "prodtypekey_instructivo_lectura_insumo_general_v0_21_3_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- calEvento.BITACORA (ocurrencia OData: calEvento.BITACORA) · 4 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."calevento_bitacora" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_evento_v0_21_3_4" text,
  "id_userrecord_v0_21_3_4" text,
  "bitacora_fecha_v0_21_3_4" date,
  "bitacora_texto_v0_21_3_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- calEvento.userINFO (ocurrencia OData: calEvento.userINFO) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."calevento_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_21_3_4" text,
  "idu_evento_v0_21_3_4" text,
  "isb_showencalendar_v0_21_3_4" numeric,
  "chart01_html_v0_21_3_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.ADDENDA (ocurrencia OData: cliente.ADDENDA) · 108 campos, 38 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_addenda" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_addenda" text,
  "id_venta" text,
  "is_addenda_complemento" text,
  "a_key" text,
  "a_value" text,
  "a_cliente_venta_concepto_hardcode_vacio" text,
  "b_cliente_venta_concepto_hardcode_vacio" text,
  "b_key" text,
  "b_value" text,
  "c_cliente_venta_concepto_hardcode_vacio" text,
  "c_key" text,
  "c_value" text,
  "d_cliente_venta_concepto_hardcode_vacio" text,
  "d_key" text,
  "d_value" text,
  "e_cliente_venta_concepto_hardcode_vacio" text,
  "e_key" text,
  "e_value" text,
  "f_cliente_venta_concepto_hardcode_vacio" text,
  "f_key" text,
  "f_value" text,
  "g_cliente_venta_concepto_hardcode_vacio" text,
  "g_key" text,
  "g_value" text,
  "h_cliente_venta_concepto_hardcode_vacio" text,
  "h_key" text,
  "h_value" text,
  "i_cliente_venta_concepto_hardcode_vacio" text,
  "i_key" text,
  "i_value" text,
  "j_cliente_venta_concepto_hardcode_vacio" text,
  "j_key" text,
  "j_value" text,
  "k_cliente_venta_concepto_hardcode_vacio" text,
  "k_key" text,
  "k_value" text,
  "l_cliente_venta_concepto_hardcode_vacio" text,
  "l_key" text,
  "l_value" text,
  "m_cliente_venta_concepto_hardcode_vacio" text,
  "m_key" text,
  "m_value" text,
  "n_cliente_venta_concepto_hardcode_vacio" text,
  "n_key" text,
  "n_value" text,
  "o_cliente_venta_concepto_hardcode_vacio" text,
  "o_key" text,
  "o_value" text,
  "p_cliente_venta_concepto_hardcode_vacio" text,
  "p_key" text,
  "p_value" text,
  "q_cliente_venta_concepto_hardcode_vacio" text,
  "q_key" text,
  "q_value" text,
  "r_cliente_venta_concepto_hardcode_vacio" text,
  "r_key" text,
  "r_value" text,
  "s_cliente_venta_concepto_hardcode_vacio" text,
  "s_key" text,
  "s_value" text,
  "t_cliente_venta_concepto_hardcode_vacio" text,
  "t_key" text,
  "t_value" text,
  "u_cliente_venta_concepto_hardcode_vacio" text,
  "u_key" text,
  "u_value" text,
  "v_cliente_venta_concepto_hardcode_vacio" text,
  "v_key" text,
  "v_value" text,
  "w_cliente_venta_concepto_hardcode_vacio" text,
  "w_key" text,
  "w_value" text,
  "x_cliente_venta_concepto_hardcode_vacio" text,
  "x_key" text,
  "x_value" text,
  "y_cliente_venta_concepto_hardcode_vacio" text,
  "y_key" text,
  "y_value" text,
  "z_cliente_venta_concepto_hardcode_vacio" text,
  "z_key" text,
  "z_value" text,
  "aa_cliente_venta_concepto_hardcode_vacio" text,
  "aa_key" text,
  "aa_value" text,
  "ab_cliente_venta_concepto_hardcode_vacio" text,
  "ab_key" text,
  "ab_value" text,
  "ac_cliente_venta_concepto_hardcode_vacio" text,
  "ac_key" text,
  "ac_value" text,
  "ad_cliente_venta_concepto_hardcode_vacio" text,
  "ad_key" text,
  "ad_value" text,
  "ae_cliente_venta_concepto_hardcode_vacio" text,
  "ae_key" text,
  "ae_value" text,
  "af_cliente_venta_concepto_hardcode_vacio" text,
  "af_key" text,
  "af_value" text,
  "ag_cliente_venta_concepto_hardcode_vacio" text,
  "ag_key" text,
  "ag_value" text,
  "ah_cliente_venta_concepto_hardcode_vacio" text,
  "ah_key" text,
  "ah_value" text,
  "rfc_cliente" text,
  "status_anexadoisb" numeric,
  "status_listoisb" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.BANCO (ocurrencia OData: cliente.BANCO) · 8 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_banco" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cliente" numeric,
  "banco_nombre" text,
  "cuenta_numero" text,
  "isb_activo" numeric,
  "banco_rfc" text,
  "cuenta_nombre" text,
  "idu_clientebanco" text,
  "isb_default" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.classify1 (ocurrencia OData: cliente.classify1) · 3 campos, 7 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_classify1" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify1" text,
  "name" text,
  "description" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.classify2 (ocurrencia OData: cliente.classify2) · 3 campos, 8 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_classify2" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify2" text,
  "name" text,
  "descripcion" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.classify3 (ocurrencia OData: cliente.classify3) · 3 campos, 7 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_classify3" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify3" text,
  "name" text,
  "descripcion" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.classify4 (ocurrencia OData: cliente.classify4) · 3 campos, 6 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_classify4" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify4" text,
  "name" text,
  "description" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.CONTACT (ocurrencia OData: cliente.CONTACT) · 18 campos, 23 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_contact" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cliente" numeric,
  "contact_nombre" text,
  "contact_cel_numero" numeric,
  "contact_email" text,
  "contact_datosextras" text,
  "contact_extencion" numeric,
  "contact_puesto" text,
  "contact_teloficina" numeric,
  "contact_isb_emailfiscal" numeric,
  "idu_contacto" text,
  "contact_cel_pais" numeric,
  "whatsappmsgs_3dhist_v0_25_3r" text,
  "whatapp_html_temp_v0_24_5r" text,
  "contact_3d_agghist_v0_25_2" text,
  "eliminado_isb_v0_25_2" numeric,
  "eliminado_timestamp_v0_25_2" timestamp,
  "eliminado_user_v0_25_2" text,
  "eliminado_razon_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.contact.userINFO (ocurrencia OData: cliente.contact.userINFO) · 5 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_contact_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_clientecontact" text,
  "idu_user" text,
  "isb_insearchportal" numeric,
  "sort_percentigual" numeric,
  "isb_exactsearchmatch" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.RED (ocurrencia OData: cliente.RED) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_red" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "cliente_id" numeric,
  "red_nombre" text,
  "red_link" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.SELECT (ocurrencia OData: cliente.SELECT) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_select" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cliente" numeric,
  "id_empleado" numeric,
  "id_isbselected" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.status3D (ocurrencia OData: cliente.status3D) · 6 campos, 9 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_status3d" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cliente_v0_25_1" numeric,
  "id_userrec_repvent_v0_25_1" numeric,
  "id_userrec_repcobranza_v0_25_1" numeric,
  "timestamp_v0_25_1" timestamp,
  "status_new_v0_25_1" text,
  "status_prev_v0_25_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- cliente.userINFO (ocurrencia OData: cliente.userINFO) · 19 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user" text,
  "id_cliente" numeric,
  "sort_percentigual" numeric,
  "isb_insearchportal" numeric,
  "isb_exactsearchmatch" numeric,
  "div_ingresosconsaldo_isbopen_v0_25_1" text,
  "div_controles_isbopen_v0_25_1" text,
  "div_egresosconsaldo_isbopen_v0_25_1" text,
  "div_credit_plazoedit_isbopen_v0_25_1" text,
  "div_credit_montoedit_isbopen_v0_25_1" text,
  "div_credit_autorized_hist_v0_25_1" text,
  "div_credit_excepciones_hist_v0_25_1" text,
  "div_statusdetalle_isbopen_v0_25_1" text,
  "div_pricedetalle_isbopen_v0_25_1" text,
  "div_surcursales_isbopen_v0_25_1" text,
  "isbinsearchlist_v0_25_1" numeric,
  "div_whatappclientemsgoptions_isbopen_v0_25_2" text,
  "div_contacto_isbopen_v0_25_2" text,
  "html_fiscal_listrfcssimilar_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- CLIENTE_ (ocurrencia OData: CLIENTE_) · 143 campos, 191 fuera
CREATE TABLE IF NOT EXISTS espejo."cliente" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "destlocal_dirnombrecomercial" text,
  "destlocal_diraddress1" text,
  "destlocal_dircolonia" text,
  "destlocal_dirdelegacion" text,
  "destlocal_dirciudad" text,
  "destlocal_diredo" text,
  "destlocal_dircp" text,
  "credito_permit_cfdi_oneexception_isb_v0_22_5r" numeric,
  "id_cliente" numeric,
  "log_created_user" text,
  "status_prospecto_captured_timestamp" timestamp,
  "log_mod_time" timestamp,
  "log_mod_user" text,
  "fiscal_razonsocial" text,
  "cuentacontabletemp_v0_20_2r" text,
  "fiscal_isbiepsnograbar_v0_21_3_2r" numeric,
  "fiscal_id_seriecfdi_v0_21_3_2r" text,
  "fiscal_rfc" text,
  "dest_6sabadoisb_v0_23_1r" numeric,
  "sort_random" numeric,
  "destenvio_diraddress1" numeric,
  "destenvio_dircolonia" text,
  "destenvio_dirdelegacion" text,
  "destenvio_dirciudad" text,
  "destenvio_diredo" text,
  "destenvio_dircp" text,
  "destenvio_contacttelefono" text,
  "dest_5viernesisb_v0_23_1r" numeric,
  "compras_total" numeric,
  "saldomonto_totalcobrable" numeric,
  "credito_dias_autorized" numeric,
  "dest_1lunesisb_v0_23_1r" numeric,
  "g_iscobrado" text,
  "credito_permit_id_userrec_quelopermitio_v0_23_1r" numeric,
  "credito_autorized_aghist" text,
  "credito_permit_quote_oneexception_isb_v0_22_1r" numeric,
  "g_isfacturado" text,
  "credito_permit_aghist_v0_25_1r" text,
  "idu_asunto_v0_25_1r" text,
  "repvent_tarea_setnexttareafechadespuesdeventa_dias" numeric,
  "credito_permit_cfdi_siempre_isb_v0_22_1r" numeric,
  "credito_monto_autorized" numeric,
  "credito_dias_rebazamax" numeric,
  "pref_dias_hasta_libre" numeric,
  "status_is_activo_pasivo_cerrado_prospecto_reactivando" text,
  "status_pasivo_fechatopasivo" date,
  "dest_7domingoisb_v0_23_1r" numeric,
  "status_pasivo_extendfechaporseguimiento_intentosused" numeric,
  "status_pasivo_extendfechaporventa_diasporventa" numeric,
  "id_repvent" numeric,
  "repvent_tasacomissionoverride" numeric,
  "dest_4juevesisb_v0_23_1r" numeric,
  "link_1" numeric,
  "dest_3miercolesisb_v0_23_1r" numeric,
  "destlocal_instructhora1" interval,
  "destlocal_instructhora2" interval,
  "destlocal_instructhoracondition" text,
  "fiscal_observacionescfdi_v0_21_3_2r" text,
  "dest_2martesisb_v0_23_1r" numeric,
  "fiscal_apifacturadotcomclienteuid" text,
  "fiscal_isb_mostradorgenerica" numeric,
  "idu_price" text,
  "g_fechahoy" date,
  "credito_dias_disponible_sobreautorized" numeric,
  "idu_classify1" text,
  "idu_classify2" text,
  "idu_classify3" text,
  "zsubv0_22_5credito_permquote_blockquoteisb_v0_21_3_2r" numeric,
  "credito_monto_disponible_sobreautorized" numeric,
  "credito_permit_quote_siempre_isb_v0_22_5r" numeric,
  "bancoitm_conceptrefid_autoasig_v0_22_4r" text,
  "id_bodega_entregalocal" numeric,
  "isb_selected_bodega" numeric,
  "saldofacturas_nocobrar" numeric,
  "saldofacturas_porvencer" numeric,
  "saldomonto_favorporaplicaraingresos" numeric,
  "saldofacturas_vencida" numeric,
  "credito_monto_rebazamax" numeric,
  "saldo_aghist" text,
  "saldofacturas_totalcobrable" numeric,
  "id_repcobranza" numeric,
  "id_repmerc" numeric,
  "saldomonto_fiscal" numeric,
  "credito_dias_utilizados" numeric,
  "dest_isbconcita_v0_26_3r" numeric,
  "destlocal_dirpais" text,
  "fiscal_idclientesistemasexternas" text,
  "saldo_aghist_isbenprocesoupdate" numeric,
  "destenvio_dirpais" text,
  "id_bodega_entregaenvio_v0_16_0" numeric,
  "id_bodega_entregarecolect_v0_16_0" numeric,
  "destlocal_contactname" text,
  "destlocal_contacttelefono" text,
  "destlocal_paquetfletenombre" text,
  "destlocal_paquetisocurre_domicilio" text,
  "destlocal_paquetinfoadicional" text,
  "destenvio_contactname" text,
  "destenvio_instructhora1" interval,
  "destenvio_instructhora2" interval,
  "destenvio_instructhoracondition" text,
  "destenvio_paquetfletenombre" text,
  "destenvio_paquetinfoadicional" text,
  "destenvio_paquetisocurre_domicilio" text,
  "destrecolect_contactname" text,
  "destrecolect_contacttelefono" text,
  "destrecolect_instructinfoadicional" text,
  "dest_primaryis_local_envio_recolect" text,
  "destenvio_paquetisb" numeric,
  "destlocal_paquetisb" numeric,
  "destrecolect_instructhora1" interval,
  "destrecolect_instructhora2" interval,
  "destrecolect_instructhoracondition" text,
  "destlocal_instructinfoadicional" text,
  "destenvio_instructinfoadicional" text,
  "repvent_observaciones_v0_16_0" text,
  "repcobranza_observaciones_v0_16_0" text,
  "fiscal_cp_v0_18_1" text,
  "id_fiscal_regfiscal_v0_18_1" numeric,
  "fiscal_resicolsb_v0_18_1" numeric,
  "fiscal_resicotasasrfavor_v0_18_1" numeric,
  "saldomonto_contraporaplicaraegresos_v0_19_0" numeric,
  "fiscal_isbiepsnodesglosar_v0_20_0" numeric,
  "idu_classify4" text,
  "credito_dias_excidentes_sobrerebase_v0_25_1" numeric,
  "credito_monto_excidentes_sobrerebase_v0_25_1" numeric,
  "credito_pedidos_requeridos_v0_25_1" numeric,
  "credito_pedidos_porcumplir_v0_25_1" numeric,
  "status_prospecto_captured_userrecid_v0_25_1" numeric,
  "precio_tasadescuentoautoasignar_v0_25_1" numeric,
  "precio_tasadescuentomaxpermitida_v0_25_1" numeric,
  "destlocal_googlemapuuid_v0_25_2" text,
  "destlocal_googlemapcoordenadas_v0_25_2" text,
  "destenvio_googlemapuuid_v0_25_2" text,
  "destenvio_googlemapcoordenadas_v0_25_2" text,
  "destlocal_3daghist_v0_25_2" text,
  "destenvio_3daghist_v0_25_2" text,
  "fiscal_observacionesparacobranza_v0_25_2" text,
  "status_cerradoorpasivomanual_userrecid_v0_25_2" numeric,
  "expediente_isblocked_v0_25_2" numeric,
  "fiscal_comext_clavepais_v0_25_3" text,
  "fiscal_comext_claveestado_v0_25_3" text,
  "fiscal_comext_taxid_v0_25_3" text,
  "repvent_monto_venta_minimo_v_26_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBANCO (ocurrencia OData: contBANCO) · 23 campos, 49 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "datos_recnamedisplay" text,
  "datos_cuentanumero" text,
  "datos_cuentaclabe" text,
  "saldo_grantotal" numeric,
  "saldo_isb_calculando_v0_22_1r" numeric,
  "cuentacontable_temp_v0_20_2r" text,
  "isb_defaultcuentaparapagarimpuestos_v0_22_1" numeric,
  "id_banco" numeric,
  "is_caja_banco_v0_21_3_3r" text,
  "isb_active" numeric,
  "id_node_v0_17_0" numeric,
  "iscarpetacuenta_v0_17_0" text,
  "lvl_v0_17_0" numeric,
  "sort_agnamecompleto_v0_17_0" text,
  "sort_agname001a100_v0_17_0" text,
  "sort_agname101a200_v0_17_0" text,
  "sort_agname201a300_v0_17_0" text,
  "datos_nombre" text,
  "idu_moneda" text,
  "saldo_disponible_v0_18_1" numeric,
  "saldo_provisionado_v0_18_1" numeric,
  "idu_satcuenta_v0_21_2_1" text,
  "acceso_usercount_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBanco.ITM (ocurrencia OData: contBanco.ITM) · 15 campos, 74 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_bancoitm" numeric,
  "id_banco" numeric,
  "fecha" date,
  "mconciliaciontexto_partedelidentify_v0_22_1" text,
  "monto_orig_bancorunningsaldo" numeric,
  "mconceptodebancotexto_v0_20_0" text,
  "monto_orig_abono_v0_22_1" numeric,
  "monto_orig_cargo_v0_22_1" numeric,
  "saldo_orig_porid_v0_22_1" numeric,
  "saldo_orig_porcomplementar_v0_22_1" numeric,
  "mconciliaciontexto_todospartes_v0_22_1" text,
  "sortorderdia_v0_22_1" numeric,
  "mconciliaciontexto_partedelcomplemento_v0_22_1" text,
  "idu_formapago_v0_22_1" text,
  "tc_tipocambiovalor_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBanco.ItmCRED (ocurrencia OData: contBanco.ItmCRED) · 20 campos, 23 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco_itmcred" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_banco_v0_22_1" numeric,
  "id_bancoitmv0_22_1" numeric,
  "fecha_v0_22_1" date,
  "monto_abono_v0_22_1" numeric,
  "monto_cargo_v0_22_1" numeric,
  "idu_user_v0_22_1" text,
  "monto_concepto_v0_22_1" text,
  "sortorderdia_v0_22_1" numeric,
  "monto_saldoresultante_v0_22_1" numeric,
  "aviso_isrojo_naranja_v0_22_1" text,
  "idu_formapago_v0_22_1" text,
  "id_cliente_v0_22_1" numeric,
  "id_prov_v0_22_1" numeric,
  "id_banco_transferencia_v0_22_1" numeric,
  "id_bancoitm_transferencia_v0_22_1" numeric,
  "monto_conciliaciontexto_v0_22_1" text,
  "idu_bancoitmcrednew_v0_22_1" text,
  "id_venta_v0_22_1" numeric,
  "idu_pofactura_v0_22_1" text,
  "autoconciliadoisb_v0_22_3" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBanco.ItmIMPORT.landing (ocurrencia OData: contBanco.ItmIMPORT.landing) · 51 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco_itmimport_landing" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "fecha" text,
  "montocargo" text,
  "montoabono" text,
  "referencia_01" text,
  "referencia_02" text,
  "referencia_03" text,
  "referencia_04" text,
  "referencia_05" text,
  "monto_tipo" text,
  "monto_importe" text,
  "referencia_06" text,
  "referencia_07" text,
  "referencia_08" text,
  "referencia_09" text,
  "referencia_10" text,
  "comission" text,
  "moneda" text,
  "status" text,
  "montoconcepto" text,
  "includeinpayloadisb" numeric,
  "zplaceholder_01" text,
  "zplaceholder_02" text,
  "zplaceholder_03" text,
  "zplaceholder_04" text,
  "zplaceholder_05" text,
  "zplaceholder_06" text,
  "zplaceholder_07" text,
  "zplaceholder_08" text,
  "zplaceholder_09" text,
  "zplaceholder_10" text,
  "zplaceholder_11" text,
  "zplaceholder_12" text,
  "zplaceholder_13" text,
  "zplaceholder_14" text,
  "zplaceholder_15" text,
  "zplaceholder_16" text,
  "zplaceholder_17" text,
  "zplaceholder_18" text,
  "zplaceholder_19" text,
  "zplaceholder_20" text,
  "zplaceholder_21" text,
  "zplaceholder_22" text,
  "zplaceholder_23" text,
  "zplaceholder_24" text,
  "zplaceholder_25" text,
  "zplaceholder_26" text,
  "zplaceholder_27" text,
  "zplaceholder_28" text,
  "zplaceholder_29" text,
  "zplaceholder_30" text,
  "idu_formapago" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBanco.userACCESO (ocurrencia OData: contBanco.userACCESO) · 14 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco_useracceso" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_banco" numeric,
  "cargo_default_isb" numeric,
  "id_userrec_v0_22_1" numeric,
  "abono_ver_isb_v0_22_1" numeric,
  "abono_cred_isb_v0_22_1" numeric,
  "abono_idycomplement_isb_v0_22_1" numeric,
  "abono_default_isb_v0_22_1" numeric,
  "cargo_ver_isb_v0_22_1" numeric,
  "cargo_cred_isb_v0_22_1" numeric,
  "cargo_idycomplement_isb_v0_22_1" numeric,
  "cargo_provisionar_isb_v0_22_1" numeric,
  "sort_banconameorden_v0_22_1" numeric,
  "sort_usernameorden_v0_22_1" numeric,
  "cuenta_autoasignado_isb_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contBanco.userINFO (ocurrencia OData: contBanco.userINFO) · 22 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."contbanco_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_17_0" text,
  "id_banco_v0_17_0" numeric,
  "isb_open_v0_17_0" numeric,
  "isb_procesando_v0_22_1" numeric,
  "itmcredavisos_count_rojos_v0_22_1" numeric,
  "itmcredavisos_count_naranjas_v0_22_1" numeric,
  "import_count_enxls_total_v0_22_1" numeric,
  "import_tasaprogreso_escribir_v0_22_1" numeric,
  "itmcred_count_new_total_v0_22_1" numeric,
  "itmcred_count_new_cargos_v0_22_1" numeric,
  "itmcred_count_new_abonos_v0_22_1" numeric,
  "import_json_v0_22_1" text,
  "import_index_v0_22_1" numeric,
  "import_count_enrevision_total_v0_22_1" numeric,
  "import_tasaprogreso_revision_v0_22_1" numeric,
  "import_count_enxls_rejected_v0_22_1" numeric,
  "import_count_enrevision_omited_v0_22_1" numeric,
  "import_count_enrevision_accepted_v0_22_1" numeric,
  "import_fecha_1start_v0_22_1" date,
  "import_fecha_2end_v0_22_1" date,
  "import_llaveingresoesmioisb_v0_22_1" numeric,
  "import_llaveegresoesmioisb_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contEGRESO (ocurrencia OData: contEGRESO) · 17 campos, 42 fuera
CREATE TABLE IF NOT EXISTS espejo."contegreso" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "g_1" numeric,
  "monto_mxn_grantotal" numeric,
  "id_egreso" numeric,
  "special_razon" text,
  "concil_special_isb" numeric,
  "z_v0_18_1link_saldo" text,
  "autoconciliadoisb_v0_22_3r" numeric,
  "monto_mxn_porcomplementargrantotal" numeric,
  "ist_abierto_cerrado" text,
  "cfdinotacargo_uuid_v0_22_1r" text,
  "monto_mxn_complementadograntotal" numeric,
  "concil_id_prov" numeric,
  "concil_id_cliente" numeric,
  "cfdi_seriefolio_v0_18_1" text,
  "cfdinotacred_uuid_v0_18_1" text,
  "concil_id_ingresoidtransfer_v0_18_1" numeric,
  "id_bancoitm_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contEgreso.clITMs (ocurrencia OData: contEgreso.clITMs) · 13 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."contegreso_clitms" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_clitms_v0_22_1" text,
  "id_egreso_v0_22_1" numeric,
  "idu_user_v0_22_1" text,
  "relate_id_ingreso_v0_22_1" numeric,
  "relate_idu_pofactura_v0_22_1" text,
  "complement_isbselected_v0_22_1" numeric,
  "sort_diffmonto_v0_22_1" numeric,
  "sort_patterncount_v0_22_1" numeric,
  "complement_orig_monto_v0_22_1" numeric,
  "provisioned_monto_estacuenta_v0_22_1" numeric,
  "provisioned_monto_otrascuentas_v0_22_1" numeric,
  "sort_fecha_v0_22_5" numeric,
  "complement_tc_tipocambiovalor_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contEgreso.ITM (ocurrencia OData: contEgreso.ITM) · 15 campos, 9 fuera
CREATE TABLE IF NOT EXISTS espejo."contegreso_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_egreso" numeric,
  "app_mxn_grantotal" numeric,
  "id_po_impuestos" numeric,
  "periodofiscal_avisorazon_v0_22_7r" text,
  "idu_relacionado_pofactura" text,
  "periodofiscal_avisoisb_v0_22_7r" numeric,
  "idu_egreso_itm" text,
  "id_relacionado_ingreso" numeric,
  "fecha_egresoitm_fechadelcomplemento_v0_20_2r" date,
  "cpagocfdi_uuid_v0_15_1" text,
  "cpagocfdi_fecha_v0_15_1" date,
  "cpagocfdi_folio_v0_15_1" numeric,
  "cpagocfdi_serie_v0_15_1" text,
  "fecha_fiscaldisplay_v0_21_3_2" text,
  "app_tc_complemento_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contEgreso.userINFO (ocurrencia OData: contEgreso.userINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."contegreso_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_egreso_v0_22_1" numeric,
  "idu_user_v0_22_1" text,
  "gmontoporcomplementar_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contINGRESO (ocurrencia OData: contINGRESO) · 31 campos, 55 fuera
CREATE TABLE IF NOT EXISTS espejo."contingreso" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_ingreso" numeric,
  "monto_mxn_grantotal" numeric,
  "concil_special_isb" numeric,
  "special_texto" text,
  "cfdinotacredorcargo_seriefolio_v0_20_2r" text,
  "ist_abierto_cerrado" text,
  "monto_mxn_applicadograntotal" numeric,
  "monto_mxn_poraplicargrantotal" numeric,
  "cfdi_comppagotimbreenprocesoisb_v0_22_3r" numeric,
  "cfdinotacargo_rfcemiso_rv0_22_1r" text,
  "concil_id_cliente" numeric,
  "concil_id_prov" numeric,
  "link_01" numeric,
  "cfdinotacargo_uuid_v0_20_2r" text,
  "zsubv0_20_2cfdinotacred_serie_v0_18_1" text,
  "zsubv0_20_2cfdinotacred_folio_v0_18_1" text,
  "cfdinotacred_uuid_v0_18_1" text,
  "cfdinotacred_rfcreceptor_v0_18_1" text,
  "cfdinotacred_isbmostrador_v0_18_1" numeric,
  "concil_id_egresoidtransfer_v0_18_1" numeric,
  "id_bancoitm_v0_22_0_1" numeric,
  "cfdinotacred_emailfechasenviado_v0_22_2" text,
  "autoconciliadoisb_v0_22_3" numeric,
  "concil_id_devo_v0_24_1" numeric,
  "cfdi_errores_hist3d_v0_26_2" text,
  "cfdi_cancel_statustype_nocancelable_cancelsolicitada_cancel_f90" text,
  "cfdi_cancel_usererrormessages_v0_26_2" text,
  "cfdi_cancel_id_userrec_v0_26_2" numeric,
  "cfdi_comppagouuid_sustitutovigente_v0_27_1" text,
  "cfdi_comppagouuid_sustitutocancelado_v0_27_1" text,
  "cfdi_cancel_estatusfiscal_v0_27_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contIngreso.clITMs (ocurrencia OData: contIngreso.clITMs) · 11 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."contingreso_clitms" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_22_1" text,
  "id_ingreso_v0_22_1" numeric,
  "relate_id_venta_v0_22_1" numeric,
  "relate_id_egreso_v0_22_1" numeric,
  "complement_orig_monto_v0_22_1" numeric,
  "complement_isbselected_v0_22_1" numeric,
  "sort_diffmonto_v0_22_1" numeric,
  "sort_patterncount_v0_22_1" numeric,
  "idu_clitms_v0_22_1" text,
  "sort_fecha_v0_22_5" numeric,
  "complement_tc_tipocambiovalor_v0_25_3" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contIngreso.ITM (ocurrencia OData: contIngreso.ITM) · 16 campos, 17 fuera
CREATE TABLE IF NOT EXISTS espejo."contingreso_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_ingreso" numeric,
  "app_mxn_grantotal" numeric,
  "id_relacionado_venta" numeric,
  "fecha_fiscaldisplay_v0_21_3_2r" text,
  "cfdicomppago_emailfechasenvio_v0_22_2r" text,
  "periodofiscal_avisoisb_v0_22_7r" numeric,
  "periodofiscal_avisorazon_v0_22_7r" text,
  "idu_ingreso_itm" text,
  "id_relacionado_egreso" numeric,
  "cfdicomppago_uuid" text,
  "id_po_impuesto" numeric,
  "fecha_ingresoitm_fechadelcomplemento" date,
  "cfdicomppago_serie" text,
  "cfdicomppago_folio" numeric,
  "app_tc_complemento_v0_28_1" numeric,
  "cierredesaldo_eliminarventaalcancelarisb_v0_26_4" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- contIngreso.ITMcfdiCancelados (ocurrencia OData: contIngreso.ITMcfdiCancelados) · 11 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."contingreso_itmcfdicancelados" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "uuid_cfdicancelado_v0_18_1" text,
  "cfdi_seriefolio_v0_18_1" text,
  "cfdi_grantotal_v0_18_1" numeric,
  "cfdi_fechatimbrado_v0_18_1" date,
  "idu_satmotivocancelacion" text,
  "uuid_cfdisustituto_v0_18_1" text,
  "accusexml_v0_18_1" text,
  "fecha_cancelado_v0_18_3" date,
  "observaciones_v0_22_5" text,
  "idu_contingresoitm" text,
  "id_contingreso" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- devo.userINFO (ocurrencia OData: devo.userINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."devo_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user" text,
  "id_devo" numeric,
  "openisb_totales_v0_24_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- DEVO_ (ocurrencia OData: DEVO_) · 21 campos, 32 fuera
CREATE TABLE IF NOT EXISTS espejo."devo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_devo_v0_24_1" numeric,
  "id_cliente_0_24_1" numeric,
  "id_bodega_0_24_1" numeric,
  "id_cfdiserie_v0_24_1" numeric,
  "area_is_captura_timbre_almacen_v0_24_1" text,
  "area_sortkey_1captura_2timbre_3almacen_0_24_1" text,
  "area_fechacaptura_v0_24_1" date,
  "area_fechatimbre_v0_24_1" date,
  "area_fechaalmacen_v0_24_1" date,
  "cfdi_transactiontimestamp_v0_24_1" timestamp,
  "cfdi_fechatimbre_v0_24_1" date,
  "monto_grantotal_v0_24_1" numeric,
  "monto_contraieps_v0_24_1" numeric,
  "monto_contraisr_porcoeficiente_v0_24_1" numeric,
  "monto_contraiva_v0_24_1" numeric,
  "monto_favorisrretenido_v0_24_1" numeric,
  "monto_favorivaretenido_v0_24_1" numeric,
  "monto_importe_v0_24_1" numeric,
  "entrega_instrucciones_v0_24_1" text,
  "id_ventarelate_v0_24_1" numeric,
  "entrega_observaciones_v0_24_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- devoITM (ocurrencia OData: devoITM) · 16 campos, 13 fuera
CREATE TABLE IF NOT EXISTS espejo."devoitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_devoitm_v0_24_1" text,
  "id_devo_v0_24_1" numeric,
  "idu_ventaitm_v0_24_1" text,
  "id_invitm_v0_24_1" numeric,
  "idu_poitm_v0_24_1" text,
  "idu_lotprod_v0_24_1" text,
  "qty_v0_24_1" numeric,
  "sub_monto_importe_v0_24_1" numeric,
  "sub_monto_grantotal_v0_24_1" numeric,
  "sub_tax_contraieps_v0_24_1" numeric,
  "sub_tax_contraiva_v0_24_1" numeric,
  "sub_tax_favorisrret_v0_24_1" numeric,
  "sub_tax_ivaret_v0_24_1" numeric,
  "id_venta_v0_24_1" numeric,
  "sub_contenido_volumen_v0_24_1" numeric,
  "idu_barril_v0_24_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- FLETE_ (ocurrencia OData: FLETE_) · 31 campos, 45 fuera
CREATE TABLE IF NOT EXISTS espejo."flete" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_flete" numeric,
  "id_bodegaorigen" numeric,
  "id_bodegadestino" numeric,
  "is_prep_origen_transito_destino_desempacado" text,
  "fecha_1prep" date,
  "fecha_2origen" date,
  "fecha_3transito" date,
  "fecha_4destino" date,
  "fecha_5desempaque" date,
  "conteo_volumen" numeric,
  "conteo_peso" numeric,
  "conteo_piezas" numeric,
  "enproceso_isb_v0_21_2_1" numeric,
  "enproceso_progreso_v0_21_2_1" numeric,
  "status_display" text,
  "fletera_nombre" text,
  "fletera_guia" text,
  "fletera_contacto" text,
  "fletera_propio_contratado" text,
  "timestamp_1prep" timestamp,
  "timestamp_2origen" timestamp,
  "timestamp_3transito" timestamp,
  "timestamp_4destino" timestamp,
  "timestamp_5desempaque" timestamp,
  "flete_instrucciones" text,
  "fechaenvio_date" date,
  "fechaenvio_diaspanish" text,
  "conteo_rastreablestotal_v0_19_0" numeric,
  "conteo_rastreablesdetalle_v0_19_0" text,
  "id_userrec_creado_v0_25_2" numeric,
  "id_userrec_desempacado_v0_25_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- FleteITM (ocurrencia OData: FleteITM) · 10 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."fleteitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_fleteitm" text,
  "id_flete" numeric,
  "idu_poitm" text,
  "idu_lotproduct" text,
  "id_invitm" numeric,
  "idu_barril" text,
  "itm_qty" numeric,
  "itm_volumen" numeric,
  "itm_peso" numeric,
  "itm_nostockdescripcion" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_cat_ (ocurrencia OData: inv_cat_) · 27 campos, 77 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_cat" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cat" numeric,
  "onvl" numeric,
  "rec_level_espacioselector_v0_22_5r" text,
  "carpeta_tasaiva" numeric,
  "carpeta_tasaieps" numeric,
  "rec_is_activo_pasivo_deleted" text,
  "id_satps_carpeta" numeric,
  "idu_satunit_carpeta" text,
  "id_itm" numeric,
  "id_node" numeric,
  "rec_is_carpeta_articulo" text,
  "rec_level_number" numeric,
  "sort_nodetreecompleto" text,
  "rec_name" text,
  "idu_satunitcontenido_carpeta" text,
  "carpeta_isproducto_gasto_costo_activo" text,
  "carpeta_isb_locked" numeric,
  "carpeta_contenidocantidad" numeric,
  "carpeta_marca" text,
  "rec_isb_activoorpasivo" numeric,
  "sort_nodetree001a100" text,
  "sort_nodetree101a200" text,
  "sort_nodetree201a300" text,
  "idu_classify1_v0_20_0" text,
  "idu_classify2_v0_20_0" text,
  "idu_classify3_v0_20_0" text,
  "idu_classify4_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_cat_user_info (ocurrencia OData: inv_cat_user_info) · 7 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_cat_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_inv_cat" numeric,
  "idu_user" text,
  "lista_prodservicios_isbopen" numeric,
  "itmsearch_keyword_isbshow_v0_16_0" numeric,
  "itmsearch_keyword_isbexact_v0_16_0" numeric,
  "itmsearch_keyword_tasasimilar_v0_16_0" numeric,
  "idu_listtorestore_v0_25_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_ (ocurrencia OData: inv_itm_) · 41 campos, 78 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "itm_codigo_upcoean13_texto_v0_20_1" numeric,
  "isb_locked_v0_21_1r" numeric,
  "isb_onpricelist" numeric,
  "id_presentacion" numeric,
  "id_invitm" numeric,
  "itm_sku" text,
  "impuesto_montoieps_v0_23_3r" numeric,
  "itm_name" text,
  "impuesto_tasa_iva" numeric,
  "impuesto_tasa_ieps" numeric,
  "isb_defaulttasas" numeric,
  "itm_marca" text,
  "itm_name_display" text,
  "z_v0_21_3_2ist_pendiente" text,
  "z_v0_21_3_2ist_entregado" text,
  "itm_is_0product_1servicio_2activo" numeric,
  "id_satclaveps" numeric,
  "isb_defaultclaveps" numeric,
  "idu_satunituso" text,
  "isb_comissionnograbar_v0_23_1r" numeric,
  "g_id_recetanode_simglobal_v0_21_1r" numeric,
  "envio_unitpeso" numeric,
  "envio_unitvolumen" numeric,
  "idu_satunitcont" text,
  "contenidocantidad" numeric,
  "idu_classify1_v0_20_0" text,
  "idu_classify2_v0_20_0" text,
  "idu_classify3_v0_20_0" text,
  "idu_classify4_v0_20_0" text,
  "itm_fraccionarancelaria" text,
  "impuesto_tasa_local_v0_26_1" numeric,
  "impuesto_tasa_isrretenido_v0_26_1" numeric,
  "impuesto_tasa_ivaretenido_v0_26_1" numeric,
  "servicio_es_gasto_costo_v0_26_1" text,
  "servicio_incrementable_isbincrementable_v0_26_1" numeric,
  "servicio_incrementable_es_precio_cantidad_v0_26_1" text,
  "iscarpeta_articulo_notused_v0_27_1" text,
  "cuentacontable_ingresoorinventario_v0_27_1" text,
  "cuentacontable_gasto_v0_27_1" text,
  "cuentacontable_costo_v0_27_1" text,
  "id_plantilla_producto_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_class1 (ocurrencia OData: inv_itm_class1) · 3 campos, 5 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_class1" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify1_v0_20_0" text,
  "name_v0_20_0" text,
  "desc_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_class2 (ocurrencia OData: inv_itm_class2) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_class2" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify2_v0_20_0" text,
  "name_v0_20_0" text,
  "desc_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_class3 (ocurrencia OData: inv_itm_class3) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_class3" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify3_v0_20_0" text,
  "name_v0_20_0" text,
  "desc_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_class4 (ocurrencia OData: inv_itm_class4) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_class4" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_classify4_v0_20_0" text,
  "name_v0_20_0" text,
  "desc_v0_20_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_precio (ocurrencia OData: inv_itm_precio) · 15 campos, 50 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_precio" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_price" text,
  "id_invitm" numeric,
  "priceunit_importe" numeric,
  "priceunit_ivamonto" numeric,
  "priceunit_iepsmonto" numeric,
  "priceunit_grantotal" numeric,
  "pricecontenido_importe" numeric,
  "pricecontenido_ivamonto" numeric,
  "pricecontenido_iepsmonto" numeric,
  "pricecontenido_grantotal" numeric,
  "z_isb_literonlist" numeric,
  "z_isb_unitonlist" numeric,
  "modificado_fecha" date,
  "isb_impreso" numeric,
  "modificado_useridu_v0_25_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_itm_user_info (ocurrencia OData: inv_itm_user_info) · 32 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_itm_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_invitm_v0_21_1" numeric,
  "idu_user_v0_21_1" text,
  "search_isb_exactsearchmatch_v0_21_1" numeric,
  "chart_itmhistory_v0_21_1" text,
  "search_sort_percentigual_v0_21_1" numeric,
  "qty_messtart_v0_21_1" numeric,
  "qty_mesend_v0_21_1" numeric,
  "qty_altaspoitm_v0_21_1" numeric,
  "qty_altasprodterm_v0_21_1" numeric,
  "qty_altastransdestino_v0_21_1" numeric,
  "qty_bajastransorigen_v0_21_1" numeric,
  "qty_bajasventaitm_v0_21_1" numeric,
  "qty_bajasinsumo_v0_21_1" numeric,
  "qty_bajastotal_v0_21_1" numeric,
  "qty_altastotal_v0_21_1" numeric,
  "qty_hoy_disponible_v0_21_1" numeric,
  "qty_porllegarqty_v0_21_1" numeric,
  "qty_porllegarlotesorposenproceso_v0_21_1" numeric,
  "qty_porllegarfechaaltaproxima_v0_21_1" date,
  "checkqtys_mesend_qtyteoretica_v0_21_1" numeric,
  "checkqtys_mesend_isberror_v0_21_1" numeric,
  "qty_hoy_apartadosfletetotal_v0_21_1" numeric,
  "qty_hoy_apartadosventas_v0_21_1" numeric,
  "constrain_id_bodega_v0_21_1" numeric,
  "constrain_idu_poitm_v0_21_1" text,
  "constrain_idu_lotprod_v0_21_1" text,
  "constrain_inventariofecha1start_v0_21_1" date,
  "constrain_inventariofecha2end_v0_21_1" date,
  "qty_altasfacturacancel_v0_23_1" numeric,
  "qty_hoy_apartadosfleteporsalir_v0_23_1" numeric,
  "qty_hoy_apartadosfleteporllegar_v0_23_1" numeric,
  "qty_altasdevo_v0_24_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_presentacion (ocurrencia OData: inv_presentacion) · 19 campos, 38 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_presentacion" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_presentacion" numeric,
  "pres_observaciones" text,
  "pres_isb_rastreable" numeric,
  "pres_contenido_cantidad" numeric,
  "pres_isb_activo" numeric,
  "pres_nombre_externa" text,
  "idu_sat_unit_contenido" text,
  "idu_sat_unit_venta" text,
  "id_node_v0_28_1" numeric,
  "node_es_presentacion_carpeta_v0_28_1" text,
  "node_level_number_v0_28_1" numeric,
  "node_sort_001_a_100_v0_28_1" text,
  "node_sort_101_a_200_v0_28_1" text,
  "node_sort_201_a_300_v0_28_1" text,
  "node_sort_completo_v0_28_1" text,
  "crear_idu_user_v0_28_1" text,
  "crear_timestamp_v0_28_1" timestamp,
  "edit_timestamp_v0_28_1" timestamp,
  "edit_idu_user_v0_28_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_presentacion_user_info (ocurrencia OData: inv_presentacion_user_info) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_presentacion_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_presentacion_v0_28_1" numeric,
  "idu_user_v0_28_1" text,
  "isb_open_v0_28_1" numeric,
  "isb_selected_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- inv_price_list (ocurrencia OData: inv_price_list) · 10 campos, 43 fuera
CREATE TABLE IF NOT EXISTS espejo."inv_price_list" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_price" text,
  "ist_activopasivo" text,
  "isb_defaultlist" numeric,
  "priv_asignar_isb_puederepsventa" numeric,
  "priv_edit_isb_puedegenventa" numeric,
  "modified_fecha" date,
  "name_internal" text,
  "created_fecha" date,
  "modified_useridu_v0_25_4" text,
  "created_useridu_v0_25_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.bitCONSUMIBLE (ocurrencia OData: lot.bitCONSUMIBLE) · 8 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_bitconsumible" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_catnode" numeric,
  "id_invitm" numeric,
  "id_lot" numeric,
  "idu_consumible_derecetanounico" text,
  "idu_satunit" text,
  "obs" text,
  "qty_bitacora" numeric,
  "qty_receta" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.bitEVENTO (ocurrencia OData: lot.bitEVENTO) · 20 campos, 14 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_bitevento" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_invcatnode" numeric,
  "id_invitm" numeric,
  "id_lot" numeric,
  "idu_eventoitm_derecetanounico" text,
  "idu_satunit" text,
  "event_isb_lectura" numeric,
  "event_lecturaunit" text,
  "event_lecturavalor_bitacora" numeric,
  "event_lecturavalor_receta" numeric,
  "event_obs_receta" text,
  "event_qty_bitacora" numeric,
  "event_qty_receta" numeric,
  "isshow_ininsumoportal" text,
  "sort1_fecha" date,
  "sort2_hora" interval,
  "sort3_orden" numeric,
  "event_diaspanish" text,
  "event_obs_bitacora" text,
  "event_isb_completo" numeric,
  "idu_eventoitm_quefuesustituido" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.bitINSUMO (ocurrencia OData: lot.bitINSUMO) · 15 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_bitinsumo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "idu_bitinsumodesdereceta_nounico" text,
  "idu_satunit" text,
  "id_catnode" numeric,
  "id_invitm" numeric,
  "cost_fecha" date,
  "cost_sub_receta" numeric,
  "cost_unit" numeric,
  "qty_receta" numeric,
  "qty_bitacora" numeric,
  "cost_sub_bitacora" numeric,
  "qty_bitfaltaalta" numeric,
  "idu_barril_v0_19_0" text,
  "isb_omitir_v0_19_0" numeric,
  "isb_pendientededarbaja_v0_19_0" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.bitPREP (ocurrencia OData: lot.bitPREP) · 17 campos, 8 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_bitprep" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "idu_proceso" text,
  "idu_satunit" text,
  "id_invcatnode" numeric,
  "id_invitm" numeric,
  "obs_receta" text,
  "obs_bitacora" text,
  "ist_open_closed_forportal" text,
  "ist_show_hide_forportal" text,
  "qty_receta" numeric,
  "qty_bitacora" numeric,
  "sort1_proceso" numeric,
  "sort2_ordenenproceso" numeric,
  "idu_prepitm_derecetanounico" text,
  "carga" numeric,
  "idu_prepitm_quefuesustituido" text,
  "isb_completo" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.bitPRODUCT (ocurrencia OData: lot.bitPRODUCT) · 5 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_bitproduct" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "idu_bitproduct" text,
  "id_presentacion" numeric,
  "qty" numeric,
  "qty_faltaalta" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.INSUMO (ocurrencia OData: lot.INSUMO) · 13 campos, 8 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_insumo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "aplicado_fecha_v0_21_3_2r" date,
  "qty" numeric,
  "aplicado_timestamp_v0_23_1r" timestamp,
  "id_invitm" numeric,
  "sub_costo" numeric,
  "idu_poitm" text,
  "idu_lotproduct" text,
  "unit_costo" numeric,
  "id_presentacionsoloaplica" numeric,
  "idu_bitinsumo" text,
  "id_bodega" numeric,
  "idu_lotinsumo_v0_19_0" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot.PROD (ocurrencia OData: lot.PROD) · 18 campos, 12 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_prod" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "qty_manufactured" numeric,
  "zsubv0_18_3qty_instock" numeric,
  "id_presentacion" numeric,
  "secret_link_envaselleno" text,
  "secret_link_envase_otradb" text,
  "id_invitm" numeric,
  "idu_lotprod" text,
  "unit_cost" numeric,
  "sub_volumemanufactured" numeric,
  "sub_costomanufactured" numeric,
  "zsubv0_18_3qty_vendido" numeric,
  "zsubv0_18_3qty_comoinsumo" numeric,
  "qtyreferencia_usedenventas_v0_18_3" numeric,
  "qtyreferencia_usedcomoinsumo_v0_18_3" numeric,
  "qtyreferencia_entrasferenciaenproceso_v0_18_3" numeric,
  "qtyreferencia_enotrasbodegasdisponibles_v0_18_3" numeric,
  "timestamp_recordcreated_v0_25_3" timestamp,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot__lot (ocurrencia OData: lot__lot) · 36 campos, 96 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_lot" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_lot" numeric,
  "alta_fecha" date,
  "yield_real_final" numeric,
  "serie_display_serie_y_folio_v0_20_1r" text,
  "serie_folio" text,
  "fecha_elaboracion" date,
  "id_plantilla" numeric,
  "isb_productosenbitacorasindaralta_v0_21_1r" numeric,
  "z_id_receta" numeric,
  "costsubreal_totaldellote_prodterm_v0_20_2r" numeric,
  "serie_valor_v0_20_1" text,
  "yield_real_percentdeesperado_v0_22_1r" numeric,
  "link_0" numeric,
  "costunitreal_granel" numeric,
  "costsubreal_totaldellote_insumo" numeric,
  "costsubreal_granel" numeric,
  "costsubreal_presentaciones" numeric,
  "costsubreceta_granel" numeric,
  "costunitreceta_granel" numeric,
  "escala_cargas" numeric,
  "costunitbitacora_granel" numeric,
  "costsubbitacora_granel" numeric,
  "yield_receta_base_1carga1replica_v0_22_1r" numeric,
  "yield_bitacora_final" numeric,
  "yield_receta_final_esperado" numeric,
  "idu_satunit" text,
  "isb_locked" numeric,
  "isb_insumoscompleto" numeric,
  "isb_productoscompleto" numeric,
  "alta_fechaest" date,
  "isb_insumosenvasescompleto" numeric,
  "yield_receta_final_faltante_v0_18_1" numeric,
  "id_bodegaalta_v0_18_3" numeric,
  "id_repprod_v0_21_3_2" numeric,
  "escala_replicas_v0_22_1" numeric,
  "idu_serie_v0_28_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_instruct (ocurrencia OData: lot_instruct) · 27 campos, 17 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_instruct" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_catnode" numeric,
  "id_invitm" numeric,
  "idu_pasoitm_derecetanounico" text,
  "idu_proceso" text,
  "idu_tenant" text,
  "idu_satunit" text,
  "isshow_ininsumoportal" text,
  "paso_isb_lectura" numeric,
  "paso_lecturaunidad" text,
  "paso_lecturavalor_receta" numeric,
  "paso_mindisplay" numeric,
  "paso_obsreceta" text,
  "paso_qty_receta" numeric,
  "proceso_isopen_closed" text,
  "proceso_isb_regresiva" numeric,
  "proceso_mintot" numeric,
  "sort1_proceso" numeric,
  "sort2_pasomin" numeric,
  "sort3_pasominorden" numeric,
  "id_lot" numeric,
  "paso_qty_bitacora" numeric,
  "paso_lecturavalor_bitacora" numeric,
  "carga" numeric,
  "paso_isb_completo" numeric,
  "idu_pasoitm_quefuesustituido" text,
  "paso_obsbitacora" text,
  "id_plantilla_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_plantilla (ocurrencia OData: lot_plantilla) · 22 campos, 73 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_plantilla" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "plantilla_yield_base_esperado" numeric,
  "id_plantilla" numeric,
  "isb_skipdiadeelaborarevento_v0_21_3_2r" numeric,
  "node_observaciones" text,
  "idu_satunit_contenido" text,
  "id_inv_cat_node" numeric,
  "node_name" text,
  "node_es_activo_pasivo" text,
  "plantilla_producto_name" text,
  "id_tenant" text,
  "cost_total" numeric,
  "cost_unit" numeric,
  "node_es_catorganizador_catproducto_receta" text,
  "node_level_number" numeric,
  "id_node" numeric,
  "node_sort_completo" text,
  "idu_serie_v0_28_1" text,
  "node_sort_001_a_100_v0_28_1" text,
  "node_sort_101_a_200_v0_28_1" text,
  "node_sort_201_a_300_v0_28_1" text,
  "node_created_user_v0_28_1" text,
  "node_created_timestamp_v0_28_1" timestamp,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_plantilla_user_info (ocurrencia OData: lot_plantilla_user_info) · 3 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_plantilla_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user" text,
  "id_plantilla" numeric,
  "isb_open" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_proceso_cat (ocurrencia OData: lot_proceso_cat) · 16 campos, 21 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_proceso_cat" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tenent" text,
  "idu_proceso" text,
  "proc_name" text,
  "proc_activo_deleted" text,
  "proc_descripcion" text,
  "node_es_proceso_carpeta_v0_28_1" text,
  "node_level_number_v0_28_1" numeric,
  "node_sort_001_a_100_v0_28_1" text,
  "node_sort_101_a_200_v0_28_1" text,
  "node_sort_201_a_300_v0_28_1" text,
  "node_sort_completo_v0_28_1" text,
  "idu_node_v0_28_1" text,
  "edit_idu_user_v0_28_1" text,
  "create_idu_user_v0_28_1" text,
  "create_timestamp_v0_28_1" timestamp,
  "edit_timestamp_v0_28_1" timestamp,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_proceso_user_info (ocurrencia OData: lot_proceso_user_info) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_proceso_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_28_1" text,
  "idu_proceso_v0_28_1" text,
  "isb_carpeta_open_v0_28_1" numeric,
  "isb_selected_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_serie_cat (ocurrencia OData: lot_serie_cat) · 15 campos, 19 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_serie_cat" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_serie_v0_28_1" text,
  "idu_node_v0_28_1" text,
  "create_timestamp_v0_28_1" timestamp,
  "create_user_v0_28_1" text,
  "edit_user_v0_28_1" text,
  "edit_timestamp_v0_28_1" timestamp,
  "node_level_number_v0_28_1" numeric,
  "node_sort_001_a_100_v0_28_1" text,
  "node_sort_101_a_200_v0_28_1" text,
  "node_sort_201_a_300_v0_28_1" text,
  "node_sort_completo_v0_28_1" text,
  "serie_description_v0_28_1" text,
  "serie_is_activo_pasivo_v0_28_1" text,
  "serie_valor_v0_28_1" text,
  "node_es_serie_carpeta_v0_28_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- lot_serie_user_info (ocurrencia OData: lot_serie_user_info) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."lot_serie_user_info" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_28_1" text,
  "idu_serie_v0_28_1" text,
  "isb_selected_v0_28_1" numeric,
  "isb_carpeta_open_v0_28_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- PO_ (ocurrencia OData: PO_) · 25 campos, 223 fuera
CREATE TABLE IF NOT EXISTS espejo."po" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_po" numeric,
  "po_descripcion" text,
  "impuesto_periodofiscaltexto_paraselector_v0_21_3_2r" text,
  "monto_mxn_importe" numeric,
  "monto_mxn_grantotal" numeric,
  "fecha_po" date,
  "landed_stock_importecondescuentototal" numeric,
  "landed_stock_volumentotalmetros" numeric,
  "landed_stock_pesototalkg" numeric,
  "landed_stock_qtytotalpiezas" numeric,
  "landed_incrementable_importe_porqty" numeric,
  "landed_incrementable_importe_porpeso" numeric,
  "landed_incrementable_importe_porvolumen" numeric,
  "landed_incrementable_importe_porprecio" numeric,
  "gasto_importetotal" numeric,
  "landed_incrementable_importe_total" numeric,
  "landedest_incrementable_importe_porpeso_v0_18_4" numeric,
  "landedest_incrementable_importe_porprecio_v0_18_4" numeric,
  "landedest_incrementable_importe_porqty_v0_18_4" numeric,
  "landedest_incrementable_importe_porvolumen_v0_18_4" numeric,
  "landedest_incrementable_importe_total_v0_18_4" numeric,
  "landedest_stock_importecondescuentototal_v0_18_4" numeric,
  "landedest_stock_pesototalkg_v0_18_4" numeric,
  "landedest_stock_qtytotalpiezas_v0_18_4" numeric,
  "landedest_stock_volumentotalmetros_v0_18_4" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poFACTURA (ocurrencia OData: poFACTURA) · 75 campos, 111 fuera
CREATE TABLE IF NOT EXISTS espejo."pofactura" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_pofactura" text,
  "id_prov" numeric,
  "id_po" numeric,
  "monto_mxn_importe_condescuento" numeric,
  "monto_mxn_tax_favoriva" numeric,
  "monto_mxn_tax_favoriepsenfactura" numeric,
  "monto_mxn_grantotal" numeric,
  "cfdi_uuid" text,
  "cfdi_fecha" date,
  "saldo_mxn_provisioned_faltante" numeric,
  "saldo_mxn_provisioned_hecho" numeric,
  "saldo_mxn_pagado_enpagos" numeric,
  "saldo_mxn_pendiente_grantotal_saldogeneral" numeric,
  "isb_impuesto" numeric,
  "saldo_fechacerrado_bancoitm_nopagar" date,
  "saldo_fecha_pagolimite" date,
  "entrega_is_entregado_pendiente" text,
  "entrega_fechaalta" date,
  "idu_provbanco_v0_22_1r" text,
  "entrega_fechaetaorig" date,
  "area_is_cotizacion_noaprobado_pagos_cerrado" text,
  "area_isb_aprobado" numeric,
  "time_cotizacion" timestamp,
  "time_enpagos" timestamp,
  "time_enrevision" timestamp,
  "time_cerrado" timestamp,
  "monto_mxn_importe_sindescuento" numeric,
  "monto_mxn_importe_descuentomonto" numeric,
  "id_bodegareceptor" numeric,
  "entrega_isbtienestock" numeric,
  "cfdi_folio" numeric,
  "area_fechacotizacion" date,
  "area_fechaenrevision" date,
  "area_fechaenpagos" date,
  "saldo_fechacerrado_egresoitm_v0_22_1r" date,
  "zsubinfov0_18_1clcomp_factisbselected_v0_15_1" numeric,
  "zsubinfov0_18_1clcomp_monto_v0_15_1" numeric,
  "zsubinfov0_18_1clcomp_g_id_egreso_v0_15_1" numeric,
  "tc_fechautilizado_v0_26_1r" date,
  "tc_fechapublicadooficialdof_v0_26_1r" date,
  "area_cerradonopagar_user_v0_21_3_5r" text,
  "cfdi_serie_v0_15_1" text,
  "zsubinfov0_18_1clcomp_g_factprovisionrestante_v0_15_1" numeric,
  "zsubinfov0_18_1clcomp_g_factsaldorestante_v0_15_1" numeric,
  "cfdi_isppdopue_v0_15_1" text,
  "comprobante_isbsincomprobantenovatener_v0_18_1" numeric,
  "comprobantedisplay_seriefolio_v0_18_1" text,
  "pdf_url_v0_18_1" text,
  "pdf_fecha_v0_18_1" date,
  "pdf_serie_v0_18_1" text,
  "pdf_folio_v0_18_1" text,
  "comprobantedisplay_fecha_v0_18_1" date,
  "comprobante_isbfaltacomprobante_v0_18_1" numeric,
  "saldo_sortvencidas_porvencer_nopagar_cerradas_v0_18_1" text,
  "saldo_sortestadocuentafecha_v0_18_1" date,
  "saldo_diasvencido_v0_18_1" numeric,
  "id_repcomp_v0_18_1" numeric,
  "saldo_fecha_pagoprogramado_v0_18_1" date,
  "monto_mxn_tax_contraivaretenido_v0_18_1" numeric,
  "monto_mxn_tax_contraisrretenido_v0_18_1" numeric,
  "entrega_fechaetaprogram_v0_18_1" date,
  "factura_observaciones_v0_18_1" text,
  "isb_lockedimpuesto_v0_18_1" numeric,
  "cfdi_pedimentonumero_v0_18_1" text,
  "idu_moneda_v0_18_1" text,
  "tc_tipocambiovalor_v0_18_1" numeric,
  "id_banco_v0_20_0" numeric,
  "cfdi_isbenlazar_anularfiltros_v0_21_2_1" numeric,
  "cfdi_idu_usodecfdi_v0_22_6" text,
  "link_googledriveurltoshowenordenpagoreporte_v0_24_1" text,
  "tc_mostrar_orig_mxn_v0_26_1" text,
  "monto_mxn_tax_favoriepsgrabable_v0_26_1" numeric,
  "monto_mxn_tax_favorlocal_v0_26_1" numeric,
  "saldo_mxn_pagado_enanticipos_v0_26_1" numeric,
  "servicio_isb_recibido_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poFactura.PRVSN (ocurrencia OData: poFactura.PRVSN) · 6 campos, 40 fuera
CREATE TABLE IF NOT EXISTS espejo."pofactura_prvsn" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "monto_grantotal" numeric,
  "idu_pofactura" text,
  "monto_conceptobancaria_v0_22_1r" text,
  "id_banco_v0_18_1" numeric,
  "idu_pofacturaprvsn_v0_18_1" text,
  "idu_provbanco_v0_22_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poFactura.PRVSN.userINFO (ocurrencia OData: poFactura.PRVSN.userINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."pofactura_prvsn_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_pofactura_prvsn_v0_22_1" text,
  "idu_user_v0_22_1" text,
  "sortqtyengroup_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poFactura.userINFO (ocurrencia OData: poFactura.userINFO) · 14 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."pofactura_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_factura" text,
  "idu_user" text,
  "saldo_provisioneddeotrascuentas" numeric,
  "clcomp_factsaldorestante" numeric,
  "clcomp_factisbselected" text,
  "clcomp_monto" numeric,
  "saldo_provisioneddeestacuenta" numeric,
  "chart_scatteritmorcat_poitmhistory_v0_18_4" text,
  "isbenproceso_v0_21_3_2" numeric,
  "linkegresopatterncount_v0_22_1" numeric,
  "linkegresomontodiferente_v0_22_1" numeric,
  "linkegresomontoprovisioned_v0_22_1" numeric,
  "div_isbopen_tcconfig_v0_26_1" numeric,
  "div_isbopen_controles_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poImpuesto.ITM (ocurrencia OData: poImpuesto.ITM) · 29 campos, 36 fuera
CREATE TABLE IF NOT EXISTS espejo."poimpuesto_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_22_7" text,
  "navfactura_tabla_v0_22_7" text,
  "navfactura_idou_v0_22_7" text,
  "navpago_idou_v0_22_7" text,
  "navpago_tabla_v0_22_7" text,
  "impuesto_venta_compra_v0_22_7" text,
  "impuesto_transtype_v0_22_7" text,
  "aviso_isb_v0_22_7" text,
  "aviso_razon_v0_22_7" text,
  "monto_iva_cargo_v0_22_7" numeric,
  "monto_iva_favor_v0_22_7" numeric,
  "monto_ieps_favor_v0_22_7" numeric,
  "monto_ieps_cargo_v0_22_7" numeric,
  "monto_ivaret_cargo_v0_22_7" numeric,
  "monto_ivaret_favor_v0_22_7" numeric,
  "monto_isrret_favor_v0_22_7" numeric,
  "monto_isrret_cargo_v0_22_7" numeric,
  "monto_isrmoral_cargo_v0_22_7" numeric,
  "monto_ivanorecibir_favor_v0_22_7" numeric,
  "monto_iepsnorecibir_favor_v0_22_7" numeric,
  "factura_seriefolio_v0_22_7" text,
  "factura_fecha_v0_22_7" date,
  "factura_grantotal_v0_22_7" numeric,
  "pago_fecha_v0_22_7" date,
  "pago_idu_formapago_v0_22_7" text,
  "pago_montocargo_v0_22_7" numeric,
  "pago_montoabono_v0_22_7" numeric,
  "factura_pue_ppd_v0_22_7" text,
  "pago_bancoitmid_v0_22_7" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- poITM (ocurrencia OData: poITM) · 44 campos, 82 fuera
CREATE TABLE IF NOT EXISTS espejo."poitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "unit_mxn_importe_condescuento" numeric,
  "qty_ordered" numeric,
  "unit_mxn_impuesto_montoiepsporcontenido_v0_26_1r" numeric,
  "unit_mxn_impuesto_trasladolocal_v0_26_1r" numeric,
  "isb_iepsnodeducible_v0_26_1r" numeric,
  "sub_mxn_impuesto_trasladolocal_v0_26_1r" numeric,
  "id_po" numeric,
  "id_invitm" numeric,
  "itm_observaciones" text,
  "tasa_trasladoiva" numeric,
  "tasa_trasladoieps" numeric,
  "unit_mxn_impuesto_trasladoiva" numeric,
  "unit_mxn_impuesto_trasladoieps" numeric,
  "unit_mxn_grantotal" numeric,
  "unit_mxn_landed_importe_montoparacostounitario" numeric,
  "sub_mxn_importe_condescuento" numeric,
  "sub_mxn_impuesto_trasladoieps" numeric,
  "sub_mxn_impuesto_trasladoiva" numeric,
  "sub_mxn_grantotal" numeric,
  "sub_mxn_landed_importe" numeric,
  "unit_mxn_importe_sindescuento" numeric,
  "tasa_descuento" numeric,
  "sub_mxn_importe_sindescuento" numeric,
  "idu_pofactura" text,
  "z_zv0_21_3_2is_entregado_pendiente" text,
  "idu_poitm" text,
  "recibir_fecha" date,
  "recibir_fechayearmonth" numeric,
  "sub_mxn_importe_descuento" numeric,
  "unit_mxn_importe_descuento" numeric,
  "is_stock_incrementable_gasto_costo" text,
  "is_typeincrementable_precio_volumen_peso_qty" text,
  "sub_mxn_estlanded_importe" numeric,
  "unit_mxn_estlanded_importe" numeric,
  "unit_mxn_impuesto_retenidoiva_v0_18_1" numeric,
  "unit_mxn_impuesto_retenidoisr_v0_18_1" numeric,
  "sub_mxn_impuesto_retenidoiva_v0_18_1" numeric,
  "sub_mxn_impuesto_retenidoisr_v0_18_1" numeric,
  "tasa_retenidoiva_v0_18_1" numeric,
  "tasa_retenidoisr_v0_18_1" numeric,
  "zsubv0_18_1subtotal_isrretenido_v0_18_1" numeric,
  "zsubv0_18_1subtotal_ivaretenido_v0_18_1" numeric,
  "isb_convertedincrementabletogasto_v0_18_1" numeric,
  "tasa_trasladolocal_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.BANCO (ocurrencia OData: prov.BANCO) · 12 campos, 14 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_banco" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_prov" numeric,
  "datos_nombredelbanco" text,
  "datos_nombretitular" text,
  "datos_cuentanumero" text,
  "datos_cuentaclabe" text,
  "status_isb_default" numeric,
  "idu_provbanco" text,
  "status_isb_activo" numeric,
  "datos_cuentaswift_v0_22_1" text,
  "datos_cuentatarjeta_v0_22_1" text,
  "datos_nombresurcursal_v0_22_1" text,
  "datos_cuentareferencia_v0_22_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.CONTACT (ocurrencia OData: prov.CONTACT) · 10 campos, 8 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_contact" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_proveedor" numeric,
  "nombre" text,
  "cel_number" numeric,
  "email" text,
  "datosextra" text,
  "teloficina_extencion" text,
  "puesto" text,
  "teloficina_numero" text,
  "idu_provcontacto_v0_18_3" text,
  "cel_pais_v0_18_3" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.GRUPO (ocurrencia OData: prov.GRUPO) · 2 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_grupo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_provgrupo_v0_21_3_5" text,
  "grupo_nombre_v0_21_3_5" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.TAG (ocurrencia OData: prov.TAG) · 4 campos, 19 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_tag" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_proveedor" numeric,
  "id_cat" numeric,
  "contador" numeric,
  "tag_timestamp_v0_18_1" timestamp,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.userACCESO (ocurrencia OData: prov.userACCESO) · 5 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_useracceso" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_prov" numeric,
  "isb_autoasignado_v0_22_1" numeric,
  "sort_provorder_v0_22_1" numeric,
  "sort_usernameorder_v0_22_1" numeric,
  "id_userrec_v0_22_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- prov.userINFO (ocurrencia OData: prov.userINFO) · 6 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."prov_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_prov" numeric,
  "idu_user" text,
  "saldodisponible_estacuenta" numeric,
  "saldodisponible_otracuenta" numeric,
  "saldodisponible_todascuentas" numeric,
  "saldodisponible_creditos" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- PROV_ (ocurrencia OData: PROV_) · 36 campos, 79 fuera
CREATE TABLE IF NOT EXISTS espejo."prov" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "local_nombrecomercial" text,
  "local_calle1" text,
  "local_calle2" text,
  "local_colonia" text,
  "local_delegacion" text,
  "local_ciudad" text,
  "local_edo" text,
  "local_cp" text,
  "isb_sintag_v0_20_1" text,
  "id_prov" numeric,
  "fiscal_razonsocial" text,
  "cuentacontable_temp_v0_20_2r" text,
  "fiscal_rfc" text,
  "z_v0_18_1viewer_link" text,
  "saldo_montfiscal" numeric,
  "credito_diasatorizado_v0_18_1" numeric,
  "saldofacturas_totalpagables" numeric,
  "provbancos_lockedisb_v0_22_1r" numeric,
  "saldofavor_total_v0_15_1" numeric,
  "saldofacturas_nopagar_v0_18_1" numeric,
  "saldofacturas_porvencer_v0_18_1" numeric,
  "saldofacturas_vencido_v0_18_1" numeric,
  "saldo_monttotalporpagar_v0_18_1" numeric,
  "saldo_aghist_data_v0_18_1" text,
  "credito_montoatorizado_v0_18_1" numeric,
  "credito_diasutilizados_v0_18_1" numeric,
  "credito_montodisponible_v0_18_1" numeric,
  "credito_diasdisponibles_v0_18_1" numeric,
  "id_bodegareceptor_v0_18_1" numeric,
  "saldoprovisioned_cuentaspropias_v0_18_1" numeric,
  "saldocontra_ingresodevoluciontotal_v0_18_1" numeric,
  "idu_satmoneda_v0_18_1" text,
  "local_pais_v0_18_2" text,
  "local_referencias_v0_18_2" text,
  "local_informacionacuerdos_v0_21_1" text,
  "idu_grupo_v0_21_3_5" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- receta.CONSUMIBLE (ocurrencia OData: receta.CONSUMIBLE) · 7 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."receta_consumible" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_receta" numeric,
  "idu_consumible" text,
  "id_catnode" numeric,
  "id_invitm" numeric,
  "idu_satunit" text,
  "qty" numeric,
  "observaciones" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- receta.ELAB (ocurrencia OData: receta.ELAB) · 20 campos, 17 fuera
CREATE TABLE IF NOT EXISTS espejo."receta_elab" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_receta" numeric,
  "idu_tenant" text,
  "idu_proceso" text,
  "idu_paso" text,
  "id_invitm" numeric,
  "sort1_proceso" numeric,
  "sort2_pasominuto" numeric,
  "sort3_pasominorden" numeric,
  "proceso_is_open_closed" text,
  "paso_qty" numeric,
  "idu_satunit" text,
  "paso_minutodisplay" numeric,
  "paso_observaciones" text,
  "paso_isb_lectura" numeric,
  "proceso_mintotal" numeric,
  "proceso_isb_cuentaregresiva" numeric,
  "id_catnodeid" numeric,
  "isshow_ininsumoportal" text,
  "paso_lecturaunidad" text,
  "paso_lecturavalor" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- receta.EVENTO (ocurrencia OData: receta.EVENTO) · 14 campos, 9 fuera
CREATE TABLE IF NOT EXISTS espejo."receta_evento" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_receta" numeric,
  "idu_satunit" text,
  "sort1_dia" numeric,
  "sort2_hora" interval,
  "sort3_ordenevent" numeric,
  "event_isb_tomarlectura" numeric,
  "event_qty" numeric,
  "event_lecturaunit" text,
  "event_obs_instructions" text,
  "id_invitm" numeric,
  "id_catnode" numeric,
  "isshow_ininsumoportal" text,
  "event_lecturavalor" text,
  "idu_evento" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- receta.INSUMOS (ocurrencia OData: receta.INSUMOS) · 10 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."receta_insumos" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_receta" numeric,
  "id_inv_itm" numeric,
  "id_tenant" text,
  "id_catnode" numeric,
  "qty" numeric,
  "idu_satunit" text,
  "cost_unit" numeric,
  "cost_total" numeric,
  "cost_fecha" date,
  "idu_recinsumo" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- receta.PREP (ocurrencia OData: receta.PREP) · 13 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."receta_prep" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_receta" numeric,
  "id_catnode" numeric,
  "id_invitm" numeric,
  "idu_satunit" text,
  "idu_tenent" text,
  "qty" numeric,
  "idu_proceso" text,
  "sort1_proceso" numeric,
  "idu_prepitm" text,
  "sort2_itm" numeric,
  "ist_show_hide_forportal" text,
  "ist_open_closed_forportal" text,
  "obs" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.ALMACEN (ocurrencia OData: rep.ALMACEN) · 21 campos, 19 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_almacen" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repalmacen" numeric,
  "id_genalmacen" numeric,
  "id_userrec" numeric,
  "id_bodegaprincipal" numeric,
  "isb_activo" numeric,
  "priv_flete_crear" numeric,
  "priv_bodega_cambiar" numeric,
  "priv_flete_area_origenatransito" numeric,
  "priv_flete_area_transitoadestino" numeric,
  "priv_flete_area_puededesempacar" numeric,
  "priv_rastreable_recibir" numeric,
  "priv_rastreable_crear" numeric,
  "priv_rastreable_overrideinfo" numeric,
  "priv_venta_area_3almacen4repartos" numeric,
  "priv_venta_area_3almacen2facturacion" numeric,
  "priv_venta_area_4repartos3almacen" numeric,
  "priv_venta_area_maxdias_4repartos3almacen" numeric,
  "priv_reporte_descargar_v0_20_2" numeric,
  "priv_venta_area_1captura2facturacion_v0_26_2" numeric,
  "priv_venta_area_2revision3almacen_v0_26_2" numeric,
  "priv_venta_puedeeditardatosdeconceptos_v0_26_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.COBRANZA (ocurrencia OData: rep.COBRANZA) · 47 campos, 101 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_cobranza" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repcobranza" numeric,
  "id_userrec" numeric,
  "priv_factura_cfditimbrar" numeric,
  "priv_factura_cfdicancelarmismomes" numeric,
  "isb_activo" numeric,
  "priv_factura_credito_cambiardiasaunafactura" numeric,
  "m_fechadia" date,
  "m_fechasemano" numeric,
  "m_fechamesano" numeric,
  "m_fechaano" numeric,
  "mdia_entiempototal" numeric,
  "mdia_entiempocobrado" numeric,
  "mdia_vencidocobrado" numeric,
  "m_histagregate" text,
  "mmes_entiempototal" numeric,
  "mmes_entiempocobrado" numeric,
  "mmes_entiempovencido" numeric,
  "mmes_vencidocobrado" numeric,
  "msem_entiempototal" numeric,
  "msem_entiempocobrado" numeric,
  "msem_pendtotal" numeric,
  "msem_entiempovencido" numeric,
  "msem_vencidocobrado" numeric,
  "mano_entiempototal" numeric,
  "mano_entiempocobrado" numeric,
  "priv_cliente_notacredito_cancelar_v0_22_1r" numeric,
  "priv_credito_anulartopesparacualquiercliente_0_26_3r" numeric,
  "mano_entiempovencido" numeric,
  "mano_vencidocobrado" numeric,
  "pref_seg_maxdiaspornextpendfecha" numeric,
  "priv_credito_puedeasignarcreditoacliente" numeric,
  "pref_credito_maxmonto" numeric,
  "pref_credito_maxdias" numeric,
  "pref_credito_rebazarmonto" numeric,
  "pref_credito_rebazardias" numeric,
  "priv_factura_nocobrar_marcar" numeric,
  "pref_factura_nocobrar_saldomaxmonto" numeric,
  "pref_cortefiscal_maxdiasdespuescorteparahacermovimientos" numeric,
  "priv_factura_complementodepagocancelar" numeric,
  "msem_pendporllegar" numeric,
  "mano_vencidototal" numeric,
  "mdia_vencidototal" numeric,
  "mmes_vencidototal" numeric,
  "msem_vencidototal" numeric,
  "pref_cliente_notacreditomonto" numeric,
  "priv_cliente_notacredito_generar" numeric,
  "priv_cliente_notacargogenerarxmllink_v0_20_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.Cobranza.userINFO (ocurrencia OData: rep.Cobranza.userINFO) · 8 campos, 9 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_cobranza_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_25_1" text,
  "id_repcobranza_v0_25_1" numeric,
  "tareas_countvencidas_v0_25_1" numeric,
  "tareas_counthoy_v0_25_1" numeric,
  "tareas_countcumplidas_todov0_25_1" numeric,
  "tareas_countcumplidas_atiempov0_25_2" numeric,
  "tareas_countcumplidas_tardev0_25_2" numeric,
  "chart_taskcumplidas_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.COMP_ (ocurrencia OData: rep.COMP_) · 25 campos, 60 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_comp" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repcomp" numeric,
  "id_userrec" numeric,
  "id_continterna" numeric,
  "isb_activo" numeric,
  "priv_factura_cotizaciongenerar" numeric,
  "priv_mercalta_altaproducto" numeric,
  "priv_factura_aprobar" numeric,
  "pref_factura_aprobarmontolimite" numeric,
  "priv_factura_cfdilink" numeric,
  "priv_factura_cfdiquitar" numeric,
  "priv_mercalta_bajaproducto" numeric,
  "priv_factura_nopagarmarcar" numeric,
  "pref_factura_nopagarsaldomontomax" numeric,
  "priv_cat_crearitmorcat" numeric,
  "priv_prov_crearborrar" numeric,
  "pref_cortefiscal_maxdias" numeric,
  "priv_mercalta_cambiarbodegareceptora" numeric,
  "priv_banco_cajachica_crear_v0_17_0" numeric,
  "priv_prov_asignarreps_aprovs_v0_18_1" numeric,
  "priv_banco_asignarreps_abancos_v0_18_1" numeric,
  "countpend_faltacfdi_v0_21_3_2" numeric,
  "countpend_entregaspend_v0_21_3_2" numeric,
  "countpend_enprovisiones_v0_21_3_2" numeric,
  "countpend_enrevision_v0_21_3_2" numeric,
  "countpend_avisos_v0_21_3_2" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.contEXT (ocurrencia OData: rep.contEXT) · 5 campos, 4 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_context" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repcontext_v0_21_3_1" numeric,
  "id_userrec_v0_21_3_1" numeric,
  "isb_activo_v0_21_3_1" numeric,
  "priv_asigsatcuentasainvitms_v0_21_3_1" numeric,
  "priv_editsatcuentascatalogo_v0_21_3_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.genVENT.userINFO (ocurrencia OData: rep.genVENT.userINFO) · 23 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_genvent_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_genvent_v0_25_1" numeric,
  "idu_user_v0_25_1" text,
  "taskcount_segventa_hoy_v0_25_1" numeric,
  "taskcount_segventa_vencida_v0_25_1" numeric,
  "carteracount_2d_activo_v0_25_1" numeric,
  "carteracount_2d_prospecto_v0_25_1" numeric,
  "carteracount_2d_reactivando_v0_25_1" numeric,
  "carteracount_2d_pasivo_v0_25_1" numeric,
  "carteracount_3d_activodeprospecto_v0_25_1" numeric,
  "carteracount_3d_activodereactivando_v0_25_1" numeric,
  "carteracount_3d_prospectos_v0_25_1" numeric,
  "carteracount_3d_reactivando_v0_25_1" numeric,
  "carteracount_3d_pasivo_v0_25_1" numeric,
  "venta_importe_meta_v0_25_1" numeric,
  "venta_importe_progresoalmeta_v0_25_1" numeric,
  "venta_importe_montoindependientedelameta_v0_25_1" numeric,
  "venta_importe_progresotasa_v0_25_1" numeric,
  "venta_volumen_progresotasa_v0_25_1" numeric,
  "venta_volumen_meta_v0_25_1" numeric,
  "venta_importe_chartprogreso_v0_25_1" text,
  "venta_volumen_chartprogreso_v0_25_1" text,
  "venta_volumen_montoindependientedelameta_v0_25_1" numeric,
  "venta_volumen_progresoalmeta_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.PROD_ (ocurrencia OData: rep.PROD_) · 16 campos, 25 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_prod" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repprod" numeric,
  "id_empleado" numeric,
  "id_genprod" numeric,
  "priv_receta_crear_borrarreceta" numeric,
  "isb_activo" numeric,
  "priv_calendar_cearevento" numeric,
  "priv_lotproduct_alta" numeric,
  "priv_lotproduct_baja" numeric,
  "priv_lotinsumo_baja" numeric,
  "priv_lotinsumo_quitar" numeric,
  "priv_calendar_borrarevento" numeric,
  "priv_calendar_editevento" numeric,
  "id_bodegarecibirbarril" numeric,
  "priv_bodegarecibir_cambiar" numeric,
  "priv_receta_editarreceta" numeric,
  "priv_lotproduct_crearlote" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.VENT.userINFO (ocurrencia OData: rep.VENT.userINFO) · 24 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_vent_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repvent_v0_25_1" numeric,
  "idu_user_v0_25_1" text,
  "chart_ventahist_sum_v0_25_1" text,
  "chart_ventahist_bar_v0_25_1" text,
  "chart_progreso_ventasubtotal_v0_25_1" text,
  "chart_progreso_ventacontenido_v0_25_1" text,
  "monto_subtotal_meta_v0_25_1" numeric,
  "monto_subtotal_monto_v0_25_1" numeric,
  "monto_contenido_meta_v0_25_1" numeric,
  "monto_contenido_monto_v0_25_1" numeric,
  "saldo_vencido_v0_25_1" numeric,
  "task_countsegventa_vencida_v0_25_1" numeric,
  "task_countsegventa_hoy_v0_25_1" numeric,
  "tasa_subtotal_progreso_v0_25_1" numeric,
  "tasa_contenido_progreso_v0_25_1" numeric,
  "carteracount_3d_activodeprospecto_v0_25_1" numeric,
  "carteracount_3d_activodereactivando_v0_25_1" numeric,
  "carteracount_3d_pasivo_v0_25_1" numeric,
  "carteracount_3d_prospecto_v0_25_1" numeric,
  "carteracount_3d_reactivando_v0_25_1" numeric,
  "task_countsegventa_cumplida_todo_v0_25_1" numeric,
  "chart_taskcumplidas_v0_25_1" text,
  "task_countsegventa_cumplida_atiempo_v0_25_1" numeric,
  "task_countsegventa_cumplida_tarde_v0_25_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- rep.VENT_ (ocurrencia OData: rep.VENT_) · 47 campos, 231 fuera
CREATE TABLE IF NOT EXISTS espejo."rep_vent" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_repvent" numeric,
  "isb_activo" numeric,
  "prefcomission_tasa" numeric,
  "id_venta_gerente" numeric,
  "prefnewcliente_credit_diasauth_v0_26_3r" numeric,
  "zchang_link_seg" numeric,
  "id_userrec" numeric,
  "zsubv0_16_0ist_dia_sem_mes_ano" text,
  "prefnewcliente_credit_montorebaz_v0_26_3r" numeric,
  "prefnewcliente_credit_pedidosminparaobtenercredito_v0_26_3r" numeric,
  "prefnewcliente_credit_montoauth_v0_26_3r" numeric,
  "prefnewcliente_credit_diasrebaz_v0_26_3r" numeric,
  "privb_nuevacliente_v0_15_1" numeric,
  "metacontenido_mes_metatotal_2d_v0_16_0" numeric,
  "metacontenido_mes_progreso_v0_16_0" numeric,
  "metasubtotal_mes_metatotal_2d_v0_16_0" numeric,
  "metas_histaggregate_3d" text,
  "metacontenido_unitnombre" text,
  "metacontenido_factorunitconvert" numeric,
  "prefstatextend_diasporseg_v0_16_0" numeric,
  "prefstatactive_diasmin_v0_16_0" numeric,
  "prefstatextend_intentosmax_v0_16_0" numeric,
  "prefstatactive_ventamin_v0_16_0" numeric,
  "prefstatpasivo_diascooloff_v0_16_0" numeric,
  "privb_agarrarpasivo_v0_16_0" numeric,
  "privb_quitardecartera_v0_16_0" numeric,
  "metacontenido_idu_unitsat_cont" text,
  "prefcomission_issin_venta_cobranza" text,
  "prefnewcliente_ciudad_v0_16_0" text,
  "prefnewcliente_edo_v0_16_0" text,
  "prefnewcliente_pais_v0_16_0" text,
  "prefnewcliente_id_bodega_v0_16_0" numeric,
  "prefnewcliente_id_repcobranza_v0_16_0" numeric,
  "prefnewcliente_idu_classify1_v0_16_0" text,
  "prefnewcliente_idu_classify2_v0_16_0" text,
  "prefnewcliente_idu_classify3_v0_16_0" text,
  "prefnewcliente_entregais_local_recolect" text,
  "privb_editardatosfiscales_v0_19_2" numeric,
  "prefnewcliente_idu_classify4_v0_20_0" text,
  "privb_reportesdescargar_v0_20_2" numeric,
  "prefdescuentotasamaxpermitida_v0_25_1" numeric,
  "cartera2d_count_pasivo_v0_25_1" numeric,
  "cartera2d_count_activo_v0_25_1" numeric,
  "cartera2d_count_prospecto_v0_25_1" numeric,
  "cartera2d_count_reactivando_v0_25_1" numeric,
  "cartera2d_count_total_vigente_v0_25_1" numeric,
  "privb_ventasdeotrasclientes_v0_26_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- report.CAT (ocurrencia OData: report.CAT) · 6 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."report_cat" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "cat_1" numeric,
  "cat_1_des" text,
  "cat_2_des" text,
  "cat_2" numeric,
  "cat_3" numeric,
  "cat_3_des" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- report.DATA (ocurrencia OData: report.DATA) · 95 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."report_data" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "sort3_rownumber" numeric,
  "a" text,
  "idu_user" text,
  "b" text,
  "c" text,
  "d" text,
  "e" text,
  "f" text,
  "g" text,
  "h" text,
  "i" text,
  "j" text,
  "k" text,
  "l" text,
  "m" text,
  "n" text,
  "o" text,
  "p" text,
  "q" text,
  "r" text,
  "s" text,
  "t" text,
  "u" text,
  "v" text,
  "w" text,
  "x" text,
  "ab" text,
  "z" text,
  "aa" text,
  "y" text,
  "idu_report" text,
  "sort1_lvl1_sortnumber" numeric,
  "sort2_lvl2_sortnumber" numeric,
  "lvl1_sumvalue1" numeric,
  "lvl1_keydescripcion1" text,
  "lvl2_sumvalue1" numeric,
  "lvl2_keydescripcion1" text,
  "ac" text,
  "ad" text,
  "lvl1_keydescripcion2" text,
  "lvl1_sumvalue2" numeric,
  "lvl1_keydescripcion3" text,
  "lvl1_sumvalue3" numeric,
  "lvl2_keydescripcion2" text,
  "lvl2_keydescripcion3" text,
  "lvl2_sumvalue2" numeric,
  "lvl2_sumvalue3" numeric,
  "ae" text,
  "af" text,
  "ag" text,
  "ah" text,
  "ai" text,
  "aj" text,
  "ak" text,
  "al" text,
  "am" text,
  "an" text,
  "ao" text,
  "ap" text,
  "aq" text,
  "ar" text,
  "as" text,
  "at" text,
  "au" text,
  "av" text,
  "aw" text,
  "ax" text,
  "ay" text,
  "az" text,
  "ba" text,
  "bb" text,
  "bc" text,
  "bd" text,
  "be" text,
  "bf" text,
  "bg" text,
  "bh" text,
  "bi" text,
  "bj" text,
  "bk" text,
  "bl" text,
  "bm" text,
  "bn" text,
  "bo" text,
  "bp" text,
  "bq" text,
  "bs" text,
  "br" text,
  "bt" text,
  "bu" text,
  "bv" text,
  "bw" text,
  "bx" text,
  "by" text,
  "bz" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- report.headerURLs (ocurrencia OData: report.headerURLs) · 2 campos, 2 fuera
CREATE TABLE IF NOT EXISTS espejo."report_headerurls" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_reporteheader" text,
  "url_headerlink" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- report.userINFO (ocurrencia OData: report.userINFO) · 68 campos, 11 fuera
CREATE TABLE IF NOT EXISTS espejo."report_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "fecha_timestampgenerated_v0_21_1_2" timestamp,
  "idu_reportsubtype_v0_21_1_2r" text,
  "idu_user_v0_21_1_2r" text,
  "report_statusis_generando_sindatos_listo_v0_21_1_2" text,
  "prog_01_b" text,
  "prog_02_b" text,
  "prog_03_b" text,
  "prog_04_b" text,
  "prog_05_b" text,
  "prog_06_b" text,
  "prog_07_b" text,
  "prog_08_b" text,
  "prog_01_a" text,
  "prog_02_a" text,
  "prog_03_a" text,
  "prog_04_a" text,
  "prog_05_a" text,
  "prog_06_a" text,
  "prog_07_a" text,
  "prog_08_a" text,
  "prog_09_a" text,
  "prog_09_b" text,
  "prog_10_a" text,
  "prog_10_b" text,
  "prog_11_a" text,
  "prog_11_b" text,
  "prog_12_a" text,
  "prog_12_b" text,
  "id_bodega_v0_21_3_5" numeric,
  "fecha_horacorte_v0_21_3_5" interval,
  "report_haltisb_v0_22_5" numeric,
  "prog_13_a" text,
  "prog_13_b" text,
  "prog_14_a" text,
  "prog_14_b" text,
  "prog_15_a" text,
  "prog_15_b" text,
  "prog_16_a" text,
  "prog_16_b" text,
  "prog_17_a" text,
  "prog_17_b" text,
  "prog_18_a" text,
  "prog_18_b" text,
  "prog_19_a" text,
  "prog_19_b" text,
  "prog_20_a" text,
  "prog_20_b" text,
  "prog_21_a" text,
  "prog_21_b" text,
  "prog_22_a" text,
  "prog_22_b" text,
  "prog_23_a" text,
  "prog_23_b" text,
  "prog_24_a" text,
  "prog_24_b" text,
  "fecha1_start_v0_22_5" date,
  "fecha2_end_v0_22_5" date,
  "fecha3_corte_v0_22_5" date,
  "gastosingresos_fechapago_fechaaprobado_v0_22_5" text,
  "gastosingresos_concepto_factura_v0_22_5" text,
  "fecha1_messpanish_v0_22_5" text,
  "impuesto_grabado_pasivo_v0_22_7" text,
  "id_cliente_v0_22_7" numeric,
  "rfc_cliente_v0_22_7" text,
  "id_repvent_v0_22_7" numeric,
  "sincostos_isb_v0_22_7" numeric,
  "prog_25_a" text,
  "prog_25_b" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- REPORT_ (ocurrencia OData: REPORT_) · 6 campos, 77 fuera
CREATE TABLE IF NOT EXISTS espejo."report" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_reporttrunco_v0_21_1_2r" text,
  "report_isbfulltenentaccess_v0_21_1_2r" numeric,
  "report_navscriptname_v0_21_1_2" text,
  "report_nameorigdev_v0_21_1_2" text,
  "report_nametenent_v0_21_1_2" text,
  "cl_fecha3_cortedisplay_mesesp_v0_22_5" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- report_CONFIG (ocurrencia OData: report_CONFIG) · 5 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."report_config" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_recorddelconfig_v_0_26_2" text,
  "id_userrec_v_0_26_2" numeric,
  "report_name" text,
  "column_configuration" text,
  "idu_reporte_v_0_26_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.CFDI_CANCELMotivos (ocurrencia OData: sat.CFDI_CANCELMotivos) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_cfdi_cancelmotivos" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_clave_v0_18_0" text,
  "motivo_v0_18_0" text,
  "descripcion_v0_18_0" text,
  "isb_habilitado_v0_18_0" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.FORMA_PAGO (ocurrencia OData: sat.FORMA_PAGO) · 5 campos, 5 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_forma_pago" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_formapago" text,
  "descripcion" text,
  "isb_defaultrecibirpago" numeric,
  "isbancarizado_si_no_opcional" text,
  "isb_defaultemiterfactura" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.METODO_PAGO (ocurrencia OData: sat.METODO_PAGO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_metodo_pago" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_metodopago" text,
  "descripcion" text,
  "isb_default" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.MONEDA (ocurrencia OData: sat.MONEDA) · 5 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_moneda" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tipomoneda" text,
  "descripcion" text,
  "isb_default" numeric,
  "isb_favorite" numeric,
  "idu_serie_banxico_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.PS (ocurrencia OData: sat.PS) · 9 campos, 17 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_ps" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "isb_favorite" numeric,
  "id_claveps" numeric,
  "cat1_tipo" text,
  "cat2_division" text,
  "cat3_grupo" text,
  "cat4_clase" text,
  "itm_nombre" text,
  "isb_selected" numeric,
  "isb_open" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.regFiscal|v0.18.1 (ocurrencia OData: sat.regFiscal|v0.18.1) · 5 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_regfiscal_v0_18_1" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_regfiscal_v0_18_1" numeric,
  "reg_isfisicamoral_v0_18_1" text,
  "reg_nombre_v0_18_1" text,
  "reg_descripcion_v0_18_1" text,
  "isb_favorito_v0_18_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.TIPO_RELACION (ocurrencia OData: sat.TIPO_RELACION) · 2 campos, 6 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_tipo_relacion" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_tiporelacion_v0_22_4" text,
  "descripcion" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.UNIT (ocurrencia OData: sat.UNIT) · 11 campos, 16 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_unit" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "unidad" text,
  "idu_satunit" text,
  "unitnombre" text,
  "unitsimbolo" text,
  "descripcion" text,
  "nota" text,
  "isb_favorite" numeric,
  "isb_mascomun" numeric,
  "cat1_tipo" text,
  "cat2_subtipo" text,
  "isb_open" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.UNIT.userINFO (ocurrencia OData: sat.UNIT.userINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_unit_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_satunit" text,
  "idu_user" text,
  "isb_selected_repventcontmeta" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- sat.USO_CFDI (ocurrencia OData: sat.USO_CFDI) · 3 campos, 3 fuera
CREATE TABLE IF NOT EXISTS espejo."sat_uso_cfdi" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_uso_cfdi" text,
  "descripcion" text,
  "isb_default" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- satCUENTA (ocurrencia OData: satCUENTA) · 20 campos, 75 fuera
CREATE TABLE IF NOT EXISTS espejo."satcuenta" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "cat_nivel_v0_21_2_1" numeric,
  "satorig_codigoag_v0_21_2_1" text,
  "cuenta_codigoag_v0_21_2_1" text,
  "cuenta_codigorec_v0_21_2_1" numeric,
  "cat_is_carpeta_articulo_v0_21_2_1" text,
  "cuenta_is_activo_pasivo_v0_21_2_1" text,
  "satorig_nombre_v0_21_2_1" text,
  "cuenta_nombre_v0_21_2_1" text,
  "idu_satcuentakey_v0_21_2_1" text,
  "id_node_v0_21_2_1" numeric,
  "id_cuenta_v0_21_2_1" numeric,
  "cuenta_monto_inicial_v0_21_2_1" numeric,
  "satorig_codigorec_v0_21_2_1" numeric,
  "cat_nivel_espaciocatalogo_v0_21_2_1" numeric,
  "cuenta_monto_final_v0_21_2_1" numeric,
  "cuenta_monto_cargos_v0_21_2_1" numeric,
  "cuenta_monto_abonos_v0_21_2_1" numeric,
  "cuenta_pendspororganizar_v0_21_2_1" numeric,
  "cuenta_isbfavorito_v0_21_3_1" numeric,
  "cuenta_sortcodigoag_v0_21_3_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- satCuenta.HIST (ocurrencia OData: satCuenta.HIST) · 7 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."satcuenta_hist" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_periodo_v0_21_2_1r" numeric,
  "id_cuenta_v0_21_2_1r" numeric,
  "monto_inicial_v0_21_2_1r" numeric,
  "monto_final_v0_21_2_1r" numeric,
  "monto_cargos_v0_21_2_1" numeric,
  "g_id_periodoprev_v0_21_2_1r" numeric,
  "monto_abonos_v0_21_2_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- satCuenta.ITM (ocurrencia OData: satCuenta.ITM) · 11 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."satcuenta_itm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_cuenta_v0_21_2_1" numeric,
  "idu_user_v0_21_2_1" text,
  "key_tabla_v0_21_2_1" text,
  "id_u_recexterno_v0_21_2_1" text,
  "fecha_v0_21_2_1" date,
  "concepto_v0_21_2_1" text,
  "monto_cargo_v0_21_2_1" numeric,
  "monto_abono_v0_21_2_1" numeric,
  "monto_saldo_v0_21_2_1" numeric,
  "sortnumber_v0_21_2_1" numeric,
  "id_u_recactivo_v0_21_3_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- satCuenta.PERIODO (ocurrencia OData: satCuenta.PERIODO) · 5 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."satcuenta_periodo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_periodo_bit" numeric,
  "created_date" date,
  "created_time" interval,
  "edit_date" date,
  "created_yyyymm_v0_21_2_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- satCuenta.userINFO (ocurrencia OData: satCuenta.userINFO) · 12 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."satcuenta_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "z_no_en_uso" text,
  "id_cuenta_v0_21_2_1" numeric,
  "isb_open_v021_2_1" numeric,
  "idu_user_v0_21_2_1" text,
  "isb_selected_v0_21_2_1" numeric,
  "monto_inicial_v0_21_2_1" numeric,
  "monto_cargos_v0_21_2_1" numeric,
  "monto_abonos_v0_21_2_1" numeric,
  "monto_final_v0_21_2_1" numeric,
  "tasafinal_global_v0_21_2_1" numeric,
  "itmtabla_isbenprogreso_v0_21_2_1" numeric,
  "itmtabla_recordcount_v0_21_2_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- user.ROLE (ocurrencia OData: user.ROLE) · 4 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."user_role" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_userrec" numeric,
  "idu_role" text,
  "isb_primary" numeric,
  "isb_activo" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- user.statusINFO (ocurrencia OData: user.statusINFO) · 18 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."user_statusinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_22_1" text,
  "status_enprocesoisb_v0_22_1" numeric,
  "status_sub1enprocesoisb_v0_22_1" numeric,
  "group01progtasa" numeric,
  "group01totalrecords" numeric,
  "webviewer_data01_v0_22_2" text,
  "webviewer_data02_v0_22_2" text,
  "webviewer_data03_v0_22_2" text,
  "webviewer_data04_v0_22_2" text,
  "status_sub2enprocesoisb_v0_23_1" numeric,
  "error_flag01_v0_23_1" text,
  "webviewer_data05_v0_25_1" text,
  "number_data01_v0_25_1" numeric,
  "number_data02_v0_25_1" numeric,
  "number_data03_v0_25_1" numeric,
  "number_data04_v0_25_1" numeric,
  "googlemaphtml_01_v0_25_2" text,
  "whatsappclienteoptions_html_v0_25_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- user.userRecListINFO (ocurrencia OData: user.userRecListINFO) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."user_userreclistinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_userrec" numeric,
  "idu_user" text,
  "isb_selected" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- USER_ (ocurrencia OData: USER_) · 38 campos, 83 fuera
CREATE TABLE IF NOT EXISTS espejo."user" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_userrec" numeric,
  "userdata_nombre_nombre" text,
  "userdata_nombre_apellidomaterno" text,
  "userdata_nombre_apellidopaterno" text,
  "idu_user_name" text,
  "acceso_roles_numberassigned" numeric,
  "user_isbloggedin" numeric,
  "fecha_altaorig" date,
  "fecha_alta" date,
  "fecha_baja" date,
  "userdata_nombre_completo" text,
  "acceso_bancos_numberassigned_v0_22_1" numeric,
  "acceso_provs_numberassigned_v0_22_1" numeric,
  "acceso_bancos_vertodos_isb_v0_22_1" numeric,
  "acceso_provs_vertodos_isb_v0_22_1" numeric,
  "acceso_bancos_diasatrasparafechademovimiento_v0_22_1" numeric,
  "acceso_enproceso_isb_v0_22_1" numeric,
  "userdata_email" text,
  "asunto_count_chatsconunreadmsgs_v0_25_1" numeric,
  "asunto_count_taskreceptorsincumplir_v0_25_1" numeric,
  "asunto_count_taskemisorsincumplir_v0_25_1" numeric,
  "home_last_context_contint_dir_genprod_genvent_repalm_repcob_f92" text,
  "whatsapp_web_app_v0_25_2" text,
  "role_isb_admin_v0_26_1" numeric,
  "role_isb_repcobranza_v0_26_1" numeric,
  "role_isb_repcompra_v0_26_1" numeric,
  "role_isb_contexterna_v0_26_1" numeric,
  "role_isb_continterna_v0_26_1" numeric,
  "role_isb_director_v0_26_1" numeric,
  "role_isb_gerentelogistica_v0_26_1" numeric,
  "role_isb_repalmacen_v0_26_1" numeric,
  "role_isb_repmerc_v0_26_1" numeric,
  "role_isb_gerenteprod_v0_26_1" numeric,
  "role_isb_repprod_v0_26_1" numeric,
  "role_isb_gerenteventa_v0_26_1" numeric,
  "role_isb_repventa_v0_26_1" numeric,
  "role_isb_reprepartos_v0_26_1" numeric,
  "navpref_almacen_fletes_rastreables_v0_26_4" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- venta.userINFO (ocurrencia OData: venta.userINFO) · 10 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."venta_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user" text,
  "id_venta" numeric,
  "isb_selected" numeric,
  "montosaldoorfacturadifferencia_v0_21_1" numeric,
  "patterncount_v0_21_3_2" numeric,
  "openisb_cfdidetalle_v0_23_1" numeric,
  "openisb_totales_v0_23_1" numeric,
  "openisb_controles_v0_23_1" numeric,
  "openisb_task_list_v0_25_1" numeric,
  "openisb_tcconfig_v0_25_3" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- VENTA_ (ocurrencia OData: VENTA_) · 156 campos, 240 fuera
CREATE TABLE IF NOT EXISTS espejo."venta" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_venta" numeric,
  "cfdi_devscanxml_isbrunfullmethod_v0_20_1r" numeric,
  "id_cliente" numeric,
  "area_fechaventa" date,
  "link_alta" text,
  "area_timestampventas" timestamp,
  "area_timestampfacturacion" timestamp,
  "area_timestampalmacen" timestamp,
  "entrega_is_local_envio_recolect_otro" text,
  "entrega_instruct_infoadicional_ventas" text,
  "area_user_repartos_v_0_28_1r" text,
  "entrega_dest_localorpersonaname" text,
  "entrega_dest_address1" text,
  "entrega_dest_colonia" text,
  "entrega_dest_delegacion" text,
  "entrega_dest_ciudad" text,
  "entrega_dest_edo" text,
  "entrega_dest_cp" text,
  "entrega_instruct_contactotelefono" text,
  "id_repvent" numeric,
  "link_1" numeric,
  "cfdi_isfacturado_pendiente" text,
  "cfdi_isb_mostradorgenerico_v0_23_1r" numeric,
  "cfdi_uid" text,
  "cfdi_facturafechatimbrar" date,
  "area_user_almacen_v_0_28_1r" text,
  "entrega_instruct_contactoname" text,
  "area_sortkey_0cotizacion_1ventas_2facturacion_3almacen_4rep_f47" text,
  "log_created_user" text,
  "log_modified_user" text,
  "log_modified_time" timestamp,
  "saldo_ispendiente_cobrado_nocobrar_cancelado" text,
  "entrega_instruct_fechaentregaoriginal" date,
  "cfdi_cancel_timestamp_v0_23_1r" timestamp,
  "monto_importe_sindiscount_sinieps" numeric,
  "monto_contraieps" numeric,
  "monto_margin_costo" numeric,
  "monto_contraiva" numeric,
  "monto_grantotal" numeric,
  "saldo_pendiente_grantotal" numeric,
  "saldo_pagado_enpagos" numeric,
  "entrega_instruct_fechaentregaisb_concita_v0_26_3r" numeric,
  "monto_importe_condiscount_sinieps" numeric,
  "monto_importe_discountmonto" numeric,
  "saldo_fecha_liquidacion_ingresoitm_v0_22_1r" date,
  "saldo_fechalimitepago" date,
  "saldo_diasvencido" numeric,
  "saldo_fecha_liquidacion_bancoitm_nocobrar" date,
  "credit_dias" numeric,
  "isb_iepsnograbarieps_v0_21_3_2" numeric,
  "cfdi_idu_user_quientimbrolafactura_v0_26_3r" text,
  "credit_anular_isbtopesoverride" numeric,
  "cfdi_cancel_fecha_v0_23_1r" date,
  "area_fecharepartos" date,
  "link_facturado" text,
  "tasa_comission_ajustada" numeric,
  "entrega_instruct_hora2" interval,
  "entrega_instruct_hora1" interval,
  "entrega_instruct_horacondition" text,
  "tasa_comission_base_v0_23_1r" numeric,
  "monto_comission_v0_23_1r" numeric,
  "cfdi_factura_timestamp_astimestamp_v0_23_1r" timestamp,
  "saldo_pagado_enanticipos_v0_22_1r" numeric,
  "idu_cdfi_usocdfi" text,
  "idu_cdfi_formapago" text,
  "idu_cdfi_metopago" text,
  "cfdi_factura_timestamp_asstring" text,
  "cfdi_nocertificadosat" text,
  "cfdi_version" text,
  "cfdi_sellosat" text,
  "cfdi_sellocfd" text,
  "cfdi_facturaserievalor" text,
  "cfdi_facturafolio" numeric,
  "cfdi_uuid" text,
  "cdfi_cadenaoriginal" text,
  "idu_price" text,
  "area_is_cotizacion_ventas_facturacion_almacen_repartos_can_f192" text,
  "id_bodega" numeric,
  "area_fechaalmacen" date,
  "area_timestamprepartos" timestamp,
  "area_fechafacturacion" date,
  "cfdi_numparcialproxima" numeric,
  "saldo_isbvencido" numeric,
  "saldo_sortestadodecuentastatus" text,
  "saldo_sortestadodecuentafecha" date,
  "entrega_instruct_paquetisb" numeric,
  "entrega_instruct_paquetfleteranombre" text,
  "entrega_instruct_paquetinstrucciones" text,
  "entrega_dest_pais" text,
  "entregaapartado_isbentregarmercancias" numeric,
  "entrega_instruct_paquetisdomicilio_ocurre" text,
  "entrega_instruct_fechadianombreespanol" text,
  "cfdi_recip_rfc_v0_16_0" text,
  "cfdi_recip_razonsocial_v0_16_0" text,
  "idu_tc_moneda_v0_16_0" text,
  "id_cfdi_serie_v0_16_0" numeric,
  "area_user_captura_v0_28_1r" text,
  "monto_favorivaretenido_v0_18_1" numeric,
  "monto_favorisrretenido_v0_18_1" numeric,
  "id_venta_relacionado_07anticipo_v0_18_1" numeric,
  "cfdi_facturaseriefolio_v0_18_1" text,
  "monto_contraisr_porcoeficiente_v0_18_1" numeric,
  "tasa_isr_v0_18_1" numeric,
  "tasa_descuento_v0_18_1" numeric,
  "area_user_facturacion_v_0_28_1r" text,
  "cfdi_observaciones_v0_18_4" text,
  "saldo_pendiente_contraiva_v0_18_4" numeric,
  "saldo_pendiente_contraieps_v0_18_4" numeric,
  "saldo_pendiente_contraisr_v0_18_4" numeric,
  "saldo_pendiente_favorisrretenido_v0_18_4" numeric,
  "saldo_pendiente_favorivaretenido_v0_18_4" numeric,
  "isb_iepsnodesglosarieps_v0_20_0" numeric,
  "monto_importe_condiscount_conieps_v0_20_0" numeric,
  "monto_importe_condiscount_display_v0_20_0" numeric,
  "monto_importe_sindiscount_conieps_v0_20_0" numeric,
  "monto_importe_sindiscount_display_v0_20_0" numeric,
  "cfdi_isb_timbreenproceso_v0_21_2_1" numeric,
  "isb_ventaenchecksum_v0_21_3_5" numeric,
  "cotizacion_nombre_v0_23_1" text,
  "cfdi_emailfechassent_v0_23_1" text,
  "credit_anular_diasrebasado_v0_23_1" numeric,
  "credit_anular_montorebasado_v0_23_1" numeric,
  "credit_anular_id_userrec_quienloanulo_v0_23_1" numeric,
  "entregaapartado_count_total_v0_23_1" numeric,
  "entregaapartado_count_apartados_v0_23_1" numeric,
  "credit_instrucciones_v0_23_1" text,
  "area_fechacotizacion_v0_23_1" date,
  "monto_margin_utilidad_v0_23_1" numeric,
  "tasa_utilidad_v0_23_1" numeric,
  "cfdi_condpago_v0_24_1" text,
  "entrega_dest_email_v0_25_2" text,
  "tc_fechapublicadooficialdof_v0_25_3" date,
  "tc_tipocambiovalor_v0_25_3" numeric,
  "tc_isfijo_orig_mxn_v0_25_3" text,
  "tc_mostrar_orig_mxn_v0_25_3" text,
  "cfdi_isb_timbrarcompcomercioexterior_v0_25_3" numeric,
  "tc_fechautilizado_v0_25_3" date,
  "cfdi_timbreprov_facturacom_facturoporti_otro_v0_25_3" text,
  "cfdi_errores_hist3d_v0_26_1r" text,
  "cfdi_cancel_statustype_nocancelable_cancelsolicitada_cance_f436" text,
  "cfdi_cancel_id_userrec_v0_26_1" numeric,
  "entrega_isbempacetado_v0_26_2" numeric,
  "entregaapartado_isbenproceso_v0_26_2" numeric,
  "cfdi_cancel_usererrormessages_v0_26_2" text,
  "monto_importe_listaprecios_sindiscount_sinieps_v0_26_2" numeric,
  "rastreables_isbtienerastreables_v0_26_2" numeric,
  "rastreables_qtyfaltanfolios_v0_26_2" numeric,
  "entrega_instruct_fechaentregaalmacen_v0_26_2" date,
  "cfdi_cancel_razon_v0_26_2" text,
  "cfdi_cancel_idu_motivosat_v0_26_2" text,
  "cfdi_cancel_uuid_04relacionadosub_newenorignsustituto_v0_26_2" text,
  "cfdi_cancel_uuid_04relacionadosub_origennewsustituido_v0_26_2" text,
  "cfdi_cancel_isbporcancelar_sustituido_v0_26_2" numeric,
  "clcfdi_cpexpedicion_v0_26_4" numeric,
  "cfdi_cancel_id_local_status_v0_27_1" numeric,
  "cfdi_cpexpedicion_v0_27_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDASH (ocurrencia OData: ventaDASH) · 27 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "col_1_v0_23_2" numeric,
  "col_2_v0_23_2" numeric,
  "col_3_v0_23_2" numeric,
  "row_dia_v0_23_2" text,
  "row_sem_v0_23_2" text,
  "row_mes_v0_23_2" text,
  "row_tri_v0_23_2" text,
  "row_ano_v0_23_2" text,
  "monto_gran_import_comis_cost_gancon_gansin_v0_23_2" text,
  "detail_filters_showisb_v0_23_2" numeric,
  "filtercount_col1_total_v0_23_2" numeric,
  "filtercount_col1_repvent_v0_23_2" numeric,
  "filtercount_col1_bodega_v0_23_2" numeric,
  "filtercount_col1_cliente_v0_23_2" numeric,
  "filtercount_col1_clasifies_v0_23_2" numeric,
  "filtercount_col2_bodega_v0_23_2" numeric,
  "filtercount_col2_clasifies_v0_23_2" numeric,
  "filtercount_col2_cliente_v0_23_2" numeric,
  "filtercount_col2_repvent_v0_23_2" numeric,
  "filtercount_col2_total_v0_23_2" numeric,
  "filtercount_col3_bodega_v0_23_2" numeric,
  "filtercount_col3_clasifies_v0_23_2" numeric,
  "filtercount_col3_cliente_v0_23_2" numeric,
  "filtercount_col3_repvent_v0_23_2" numeric,
  "filtercount_col3_total_v0_23_2" numeric,
  "monto_display_v0_23_3" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.BODEGA (ocurrencia OData: ventaDash.config.BODEGA) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_bodega" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "id_bodega_v0_23_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.classify1 (ocurrencia OData: ventaDash.config.classify1) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_classify1" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "idu_classify1_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.classify2 (ocurrencia OData: ventaDash.config.classify2) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_classify2" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "idu_classify2_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.classify3 (ocurrencia OData: ventaDash.config.classify3) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_classify3" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "idu_classify3_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.classify4 (ocurrencia OData: ventaDash.config.classify4) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_classify4" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "idu_classify4_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.CLIENTE (ocurrencia OData: ventaDash.config.CLIENTE) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_cliente" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "id_cliente_v0_23_1" numeric,
  "rfc_cliente_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.config.repVENT (ocurrencia OData: ventaDash.config.repVENT) · 3 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_config_repvent" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" numeric,
  "id_repvent_v0_23_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.result (ocurrencia OData: ventaDash.result) · 23 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_result" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_comparecolumn_v0_23_1" text,
  "idu_periodokey_v0_23_1" text,
  "grantotal_monto_v0_23_1" numeric,
  "importe_monto_v0_23_1" numeric,
  "costo_monto_v0_23_1" numeric,
  "ganancia_sincomision_monto_v0_23_1" numeric,
  "comision_monto_v0_23_1" numeric,
  "ganancia_concomision_monto_v0_23_1" numeric,
  "ganancia_concomision_tasa_v0_23_1" numeric,
  "ganancia_sincomision_tasa_v0_23_1" numeric,
  "grantotal_array_sum_v0_23_1" text,
  "grantotal_array_bar_v0_23_1" text,
  "comision_array_bar_v0_23_1" text,
  "comision_array_sum_v0_23_1" text,
  "costo_array_sum_v0_23_1" text,
  "costo_array_bar_v0_23_1" text,
  "importe_array_bar_v0_23_2" text,
  "importe_array_sum_v0_23_2" text,
  "ganancia_concomision_array_sum_v0_23_2" text,
  "ganancia_concomision_array_bar_v0_23_2" text,
  "ganancia_sincomision_array_bar_v0_23_2" text,
  "ganancia_sincomision_array_sum_v0_23_2" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaDash.resultDISPLAY (ocurrencia OData: ventaDash.resultDISPLAY) · 12 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventadash_resultdisplay" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "idu_row_periodo_v0_23_1" text,
  "id_column_v0_23_1" numeric,
  "fecha_1start_v0_23_1" date,
  "fecha_2end_v0_23_1" date,
  "fecha_display_v0_23_1" text,
  "result_monto_v0_23_1" numeric,
  "result_tasa_v0_23_1" numeric,
  "enprocesoisb_v0_23_1" numeric,
  "chart_bar_sum_v0_23_1" text,
  "result_chart_sum_v0_23_1" text,
  "result_chart_bar_v0_23_1" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaITM.masFrequent (ocurrencia OData: ventaITM.masFrequent) · 3 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."ventaitm_masfrequent" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_user_v0_23_1" text,
  "id_invitm_v0_23_1" text,
  "qtytotal_v0_23_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaITM.userINFO (ocurrencia OData: ventaITM.userINFO) · 4 campos, 0 fuera
CREATE TABLE IF NOT EXISTS espejo."ventaitm_userinfo" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "idu_ventaitm_v0_24_1" text,
  "idu_user_v0_24_1" text,
  "qty_devo_v0_24_1" numeric,
  "isb_selected_v0_24_1" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- ventaITM_ (ocurrencia OData: ventaITM_) · 52 campos, 80 fuera
CREATE TABLE IF NOT EXISTS espejo."ventaitm" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "id_venta" numeric,
  "tasa_contraiva" numeric,
  "tasa_contraieps" numeric,
  "unit_tax_montoiepsporcontenido_v0_23_3r" numeric,
  "sub_comision_monto_v0_23_1r" numeric,
  "tasa_discount" numeric,
  "unit_tax_contraieps" numeric,
  "unit_tax_contraiva" numeric,
  "tasa_comision_v0_23_1r" numeric,
  "qty" numeric,
  "unit_mont_sindiscount_sinieps" numeric,
  "unit_mont_grantotal" numeric,
  "sub_mont_sindiscount_sinieps" numeric,
  "sub_tax_contraiva" numeric,
  "sub_tax_contraieps" numeric,
  "sub_mont_grantotal" numeric,
  "unit_comision_monto_v0_23_1r" numeric,
  "unit_margin_costo" numeric,
  "sub_margin_costo" numeric,
  "unit_discount_monto" numeric,
  "sub_discount_monto" numeric,
  "sub_mont_condiscount_sinieps" numeric,
  "unit_mont_condiscount_sinieps" numeric,
  "cfdi_objetoimpuesto_v0_28_1r" numeric,
  "idu_barril" text,
  "link_envaselleno" text,
  "qty_devo_v0_24_1r" numeric,
  "id_invitm" numeric,
  "idu_poitm" text,
  "idu_lotprod" text,
  "idu_ventaitm" text,
  "idu_pricelistitm" text,
  "tasa_favorivaretenido_v0_18_1" numeric,
  "tasa_favorisrretenido_v0_18_1" numeric,
  "sub_tax_favorisrret_v0_18_1" numeric,
  "sub_tax_favorivaret_v0_18_1" numeric,
  "unit_tax_favorivaret_v0_18_1" numeric,
  "unit_tax_favorisrret_v0_18_1" numeric,
  "id_satclaveps_v0_18_1" numeric,
  "unit_mont_condiscount_conieps_v0_20_0" numeric,
  "unit_mont_condiscount_display_v0_20_0" numeric,
  "sub_mont_condiscount_conieps_v0_20_0" numeric,
  "sub_mont_condiscount_display_v0_20_0" numeric,
  "sub_mont_sindiscount_conieps_v0_20_0" numeric,
  "sub_mont_sindiscount_display_v0_20_0" numeric,
  "unit_mont_sindiscount_conieps_v0_20_0" numeric,
  "unit_mont_sindiscount_display_v0_20_0" numeric,
  "unit_margin_ganancia_v0_23_1" numeric,
  "sub_margin_ganancia_v0_23_1" numeric,
  "tasa_marginganancia_v0_23_1" numeric,
  "isboriginalitm_v0_23_1" numeric,
  "conceptodescripcionalterna_v0_25_3" text,
  PRIMARY KEY (tenant_id, fm_rowid)
);

-- zSUBv0.11.1prov.PREF (ocurrencia OData: zSUBv0.11.1prov.PREF) · 1 campos, 1 fuera
CREATE TABLE IF NOT EXISTS espejo."zsubv0_11_1prov_pref" (
  id uuid,  -- UUID v5 de tenant + tabla + llave legacy
  tenant_id text NOT NULL,
  fm_rowid bigint NOT NULL,
  fm_rowmodid bigint,
  sincronizado_en timestamptz NOT NULL DEFAULT now(),
  "zsubv0_11_1id_proveedor_sat" numeric,
  PRIMARY KEY (tenant_id, fm_rowid)
);
