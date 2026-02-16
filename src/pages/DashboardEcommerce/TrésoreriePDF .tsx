import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image,
} from "@react-pdf/renderer";
import moment from "moment";

Font.register({
  family: "Roboto",
  fonts: [
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf", fontWeight: 700 },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf", fontWeight: 300 },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-italic-webfont.ttf", fontStyle: "italic" },
  ],
});

// Brand colors
const COLORS = {
  primary: '#2c3e50',    // Dark Navy
  secondary: '#34495e',  // Slightly Lighter Navy
  accent: '#e67e22',     // Orange for highlights
  headerBg: '#f0f4f8',   // Light gray-blue for headers
  borderColor: '#bdc3c7',// Light border
  text: '#2c3e50',       // Dark text
  white: '#ffffff',
  groupHeaderBg: '#d6eaf8' // Light blue for group headers
};

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: "Roboto",
    fontSize: 8,
    backgroundColor: "#ffffff",
    lineHeight: 1.2,
    color: COLORS.text
  },
 header: {
  marginBottom: 10, // Reduced from 20
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: `2pt solid ${COLORS.primary}`,
  paddingBottom: 5 // Reduced from 10
},
  logo: {
    width: 120,
    height: 60,
    objectFit: "contain",
  },
  companyInfo: {
    fontSize: 9,
    lineHeight: 1.2,
    textAlign: "right",
    color: COLORS.secondary
  },
  titleContainer: {
    marginBottom: 8,
    alignItems: 'center'
  },
 title: {
  fontSize: 16,
  fontWeight: "bold",
  textAlign: "center",
  color: COLORS.primary,
  textTransform: "uppercase",
  letterSpacing: 1,
  marginBottom: 2 // Reduced from 5
},
period: {
  fontSize: 12,
  color: "black",
  paddingVertical: 2, // Reduced from 4
  paddingHorizontal: 12,
  borderRadius: 10,
  alignSelf: 'center',
  marginTop: 5 // Added small top margin
},

  // Table
  tableContainer: {
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    borderRadius: 4,
    marginTop: 15,
    overflow: 'hidden'
  },

  // Table header row
  tableHeader: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    paddingVertical: 6,
    alignItems: 'center'
  },

  // Header cells
  headerCell: {
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "center",
    paddingHorizontal: 2
  },

  // Group header
  groupHeader: {
    backgroundColor: COLORS.groupHeaderBg,
    paddingVertical: 6,
    paddingHorizontal: 8,
    fontSize: 9,
    fontWeight: "bold",
    color: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderColor,
    marginTop: 0
  },

  // Rows
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    minHeight: 20,
    alignItems: "center",
    paddingVertical: 4
  },
  rowEven: {
    backgroundColor: '#fbfcfc'
  },

  // Cells
  cell: {
    fontSize: 8,
    paddingHorizontal: 2,
    textAlign: 'center',
    color: COLORS.text
  },

  // Column widths
  colDate: { width: "10%" },
  colNum: { width: "16%" },
  colClient: { width: "22%", textAlign: "left", paddingLeft: 4 },
  colMode: { width: "20%", textAlign: "left", paddingLeft: 4 },
  colAmount: { width: "12%", textAlign: "right", paddingRight: 4, fontWeight: 'bold' },
  colRefDate: { width: "10%" },
  colType: { width: "10%" },

  // Group total row
  groupTotalRow: {
    flexDirection: "row",
    backgroundColor: '#fafafa',
    borderTopWidth: 1,
    borderTopColor: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderColor,
    alignItems: "center",
    paddingVertical: 6
  },
  groupTotalLabel: {
    width: "68%",
    textAlign: "right",
    paddingRight: 10,
    fontSize: 8,
    fontWeight: "bold",
    color: COLORS.secondary,
    textTransform: 'uppercase'
  },
  groupTotalValue: {
    width: "12%",
    textAlign: "right",
    paddingRight: 4,
    fontSize: 9,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  // Grand total
  totalRow: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginTop: 15,
    borderRadius: 4,
    justifyContent: "space-between",
    alignItems: "center"
  },
  totalLabel: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: 'uppercase'
  },
  totalValue: {
    fontSize: 12,
    fontWeight: "bold"
  },

  // Footer
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderColor,
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  footerText: {
    fontSize: 6,
    color: '#7f8c8d',
  },

  pageNumber: {
    fontSize: 6,
    color: '#7f8c8d'
  },

// Update your group header styles with different blue shades:
groupHeaderCash: {
  backgroundColor: '#e6f7ff', // Light sky blue
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},
groupHeaderCheck: {
  backgroundColor: '#e6f2ff', // Light cornflower blue
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},
groupHeaderTransfer: {
  backgroundColor: '#f0f8ff', // Light alice blue
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},
groupHeaderCard: {
  backgroundColor: '#f5fbff', // Very light azure
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},
groupHeaderOther: {
  backgroundColor: '#f8fcff', // Very light blue-white
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},
groupHeaderRetention: {
  backgroundColor: '#e6f0ff', // Light steel blue
  paddingVertical: 6,
  paddingHorizontal: 8,
  fontSize: 9,
  fontWeight: "bold",
  color: COLORS.primary,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.borderColor,
  marginTop: 0
},


  
});

const TrésoreriePDF: React.FC<any> = ({ data, companyInfo, dateRange }) => {
  // Safe format amount function
  const formatAmount = (value: any) => {
    if (value === null || value === undefined) return "0.000";
    const num = typeof value === 'number' ? value : parseFloat(value);
    if (isNaN(num)) return "0.000";
    return num.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const allTransactions = data?.transactions || [];

  const getClientName = (transaction: any) => {
    if (!transaction) return "N/A";

    if (transaction.client) {
      if (typeof transaction.client === 'string') return transaction.client.trim();
      if (typeof transaction.client === 'object') {
        return (
          transaction.client.name ||
          transaction.client.raison_sociale ||
          transaction.client.designation ||
          'Client'
        ).trim();
      }
    }

    if (transaction.clientName && typeof transaction.clientName === 'string') {
      return transaction.clientName.trim();
    }

    if (transaction.type === 'vente_comptoire') return 'Comptoir';
    return 'Client';
  };

  // Improved helper to get payment label for a SINGLE payment method
  const getSinglePaymentLabel = (pm: any) => {
    if (!pm || !pm.method) return "Espèces";
    const method = pm.method.toLowerCase();

    if (method.includes("cheque") || method.includes("chèque")) {
      const banque = pm.banque ? `${pm.banque} ` : '';
      const numero = pm.numero ? `N°${pm.numero}` : '';
      return `Chèque ${banque}${numero}`.trim();
    }
    if (method.includes("traite")) {
      const numero = pm.numero ? `N°${pm.numero}` : '';
      const dateEcheance = pm.dateEcheance ? moment(pm.dateEcheance).format("DD/MM/YY") : '';
      return `Traite ${numero} ${dateEcheance}`.trim();
    }
    if (method.includes("virement")) return "Virement bancaire";
    if (method.includes("tpe") || method.includes("carte")) return "Carte Bancaire";
    if (method.includes("autre")) return "Autre";

    return "Espèces"; // Default fallback
  };

  // Helper to categorize payment group based on a single method
  const getSinglePaymentGroup = (pm: any) => {
    if (!pm || !pm.method) return "Espèces";
    const method = pm.method.toLowerCase();

    if (method.includes("retention") || method.includes("retenue")) return "Retenue";
    if (method.includes("cheque") || method.includes("chèque")) return "Chèque";
    if (method.includes("traite")) return "Traite";
    if (method.includes("virement")) return "Virement";
    if (method.includes("tpe") || method.includes("carte")) return "Carte";
    if (method.includes("autre")) return "Autre";

    return "Espèces";
  };

  const getDocumentNumber = (transaction: any) => {
    let docNumber = '';
    switch (transaction.type) {
      case 'facture_direct':
        docNumber = transaction.numeroFacture || transaction.numero || '';
        break;
      case 'encaissement':
        if (transaction.source && transaction.source.includes('Facture')) {
          docNumber = transaction.source.replace('Facture ', '');
        } else {
          docNumber = transaction.numero || '';
        }
        break;
      case 'bon_commande':
        docNumber = transaction.numeroCommande || transaction.numero || '';
        break;
      case 'paiement_bc':
        if (transaction.source && transaction.source.includes('BC')) {
          docNumber = transaction.source.replace('BC ', '');
        } else {
          docNumber = transaction.numero || '';
        }
        break;
      case 'vente_comptoire':
        docNumber = transaction.numeroCommande || transaction.numero || '';
        break;
      default:
        docNumber = transaction.numero || '';
    }
    return docNumber;
  };

  const getTypeRef = (transaction: any) => {
    if (!transaction) return "F";
    if (transaction.type) {
      if (['vente_comptoire'].includes(transaction.type)) return "V";
      if (['bon_commande', 'paiement_bc', 'retenue_bc', 'retenue_bc_direct'].includes(transaction.type)) return "C";
    }
    const docNumber = transaction.numero || transaction.numeroCommande || '';
    if (docNumber.toUpperCase().includes('COMMANDE') || docNumber.toUpperCase().includes('BC')) return "C";
    return "F";
  };

  // Core Processing Logic
  const processTransactions = (transactions: any[]) => {
    const processedRegular: any[] = [];
    const processedRetenue: any[] = [];

    transactions.forEach(transaction => {
      if (!transaction) return;

      const clientName = getClientName(transaction);
      const docNumber = getDocumentNumber(transaction);
      const typeRef = getTypeRef(transaction);
      const paymentMethods = transaction.paymentMethods || [];

      // 1. Handle Retenue (if explicit fields exist)
      if (transaction.hasRetenue && transaction.montantRetenue) {
        const retenueAmount = parseFloat(transaction.montantRetenue) || 0;
        if (retenueAmount > 0) {
          processedRetenue.push({
            ...transaction,
            uniqueId: `${transaction.id}_retenue`,
            montant: retenueAmount,
            clientName,
            documentAndPayment: docNumber || 'Retenue',
            typeRef,
            paymentLabel: "Retenue à la source",
            paymentGroup: "Retenue",
            date: transaction.date
          });
        }
      }

      // 2. Handle Payments
      // Filter out retenue methods if they accidentally got into paymentMethods array
      const realPaymentMethods = paymentMethods.filter((p: any) => {
        const m = (p?.method || '').toLowerCase();
        return !m.includes('retenue') && m !== 'retention';
      });

      if (realPaymentMethods.length > 0) {
        // SPLIT PAYMENTS: One row per payment method
        realPaymentMethods.forEach((pm: any, idx: number) => {
          const amount = parseFloat(pm.amount) || 0;
          if (amount > 0) {
            processedRegular.push({
              ...transaction,
              uniqueId: `${transaction.id}_pm_${idx}`,
              montant: amount, // Use the specific amount for this method
              clientName,
              documentAndPayment:  docNumber,
              typeRef,
              paymentLabel: getSinglePaymentLabel(pm),
              paymentGroup: getSinglePaymentGroup(pm),
              date: transaction.date
            });
          }
        });
      } else {
        // Fallback for legacy transactions (no paymentMethods array)
        // Only if it's not a purely retenue transaction being handled above
        let regularMontant = typeof transaction.montant === 'number'
          ? transaction.montant
          : parseFloat(transaction.montant) || 0;

        if (regularMontant > 0) {
          // Default to Espèces if unknown
          processedRegular.push({
            ...transaction,
            uniqueId: `${transaction.id}_legacy`,
            montant: regularMontant,
            clientName,
            documentAndPayment: docNumber,
            typeRef,
            paymentLabel: "Espèces", // Default
            paymentGroup: "Espèces",
            date: transaction.date
          });
        }
      }
    });

    return { processedRegular, processedRetenue };
  };

  const { processedRegular, processedRetenue } = processTransactions(allTransactions);

  // Grouping
  const grouped = processedRegular.reduce((acc: any, t: any) => {
    const groupKey = t.paymentGroup;
    if (!acc[groupKey]) acc[groupKey] = [];
    acc[groupKey].push(t);
    return acc;
  }, {});

  if (processedRetenue.length > 0) {
    grouped["Retenue"] = processedRetenue;
  }

  const groupOrder = ["Espèces", "Chèque", "Virement", "Traite", "Carte", "Autre", "Retenue"];
  const sortedGroups = Object.keys(grouped).sort((a, b) => {
    const ia = groupOrder.indexOf(a);
    const ib = groupOrder.indexOf(b);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

  const totalRegular = processedRegular.reduce((s: number, t: any) => s + t.montant, 0);
  const totalRetenue = processedRetenue.reduce((s: number, t: any) => s + t.montant, 0);
  const totalGeneral = totalRegular + totalRetenue;

  if (allTransactions.length === 0) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <View style={styles.header}>
            <View>
              {companyInfo.logo && <Image src={companyInfo.logo} style={styles.logo} />}
            </View>
      
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>RECETTE</Text>
            <Text style={styles.period}>
              Du {moment(dateRange.startDate).format("DD/MM/YYYY")} au {moment(dateRange.endDate).format("DD/MM/YYYY")}
            </Text>
          </View>
          <View style={{ marginTop: 100, alignItems: 'center' }}>
            <Text style={{ color: COLORS.secondary }}>Aucune transaction trouvée pour cette période.</Text>
          </View>
        </Page>
      </Document>
    );
  }

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            {companyInfo.logo && <Image src={companyInfo.logo} style={styles.logo} />}
          </View>
  
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>RECETTE</Text>
          <Text style={styles.period}>
            DU {moment(dateRange.startDate).format("DD/MM/YYYY")} AU {moment(dateRange.endDate).format("DD/MM/YYYY")}
          </Text>
        </View>

        <View style={styles.tableContainer}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerCell, styles.colDate]}>DATE</Text>
            <Text style={[styles.headerCell, styles.colNum]}>DOC / REF</Text>
            <Text style={[styles.headerCell, styles.colClient]}>CLIENT</Text>
            <Text style={[styles.headerCell, styles.colMode]}>DETAILS PAIEMENT</Text>
            <Text style={[styles.headerCell, styles.colAmount]}>MONTANT</Text>
            <Text style={[styles.headerCell, styles.colRefDate]}>DATE REF</Text>
            <Text style={[styles.headerCell, styles.colType]}>TYPE</Text>
          </View>

{sortedGroups.map((groupKey) => {
  const transactions = grouped[groupKey] || [];
  if (transactions.length === 0) return null;
  const groupSum = transactions.reduce((s: number, t: any) => s + t.montant, 0);
  const operationCount = transactions.length;

  // Determine which style to use based on group key
  let groupHeaderStyle;
  switch (groupKey) {
    case 'Espèces':
      groupHeaderStyle = styles.groupHeaderCash;
      break;
    case 'Chèque':
      groupHeaderStyle = styles.groupHeaderCheck;
      break;
    case 'Virement':
      groupHeaderStyle = styles.groupHeaderTransfer;
      break;
    case 'Traite':
      groupHeaderStyle = styles.groupHeaderTransfer; // Same as Virement or create separate
      break;
    case 'Carte':
      groupHeaderStyle = styles.groupHeaderCard;
      break;
    case 'Retenue':
      groupHeaderStyle = styles.groupHeaderRetention;
      break;
    default:
      groupHeaderStyle = styles.groupHeaderOther;
  }

  return (
    <View key={groupKey}>
     <Text style={groupHeaderStyle}>
  {groupKey === "Retenue" ? "RETENUE À LA SOURCE" : 
   groupKey === "Carte" ? "CARTES BANCAIRE" : groupKey.toUpperCase()}S 
  {` (${operationCount} opération${operationCount > 1 ? 's' : ''})`}
</Text>

      {transactions.map((t: any, i: number) => (
        <View key={i} style={[styles.row, i % 2 === 1 ? styles.rowEven : {}]}>
          <Text style={[styles.cell, styles.colDate]}>
            {t.date ? moment(t.date).format("DD/MM/YY") : "-"}
          </Text>
          <Text style={[styles.cell, styles.colNum]}>
            {t.documentAndPayment || "-"}
          </Text>
          <Text style={[styles.cell, styles.colClient]}>
            {t.clientName}
          </Text>
          <Text style={[styles.cell, styles.colMode]}>
            {t.paymentLabel}
          </Text>
          <Text style={[styles.cell, styles.colAmount]}>
            {formatAmount(t.montant)}
          </Text>
          <Text style={[styles.cell, styles.colRefDate]}>
            {t.date ? moment(t.date).format("DD/MM/YY") : "-"}
          </Text>
          <Text style={[styles.cell, styles.colType]}>
            {t.typeRef}
          </Text>
        </View>
      ))}

      <View style={styles.groupTotalRow}>
        <Text style={styles.groupTotalLabel}>
          TOTAL {groupKey === "Retenue" ? "RETENUE" : groupKey.toUpperCase()} :
        </Text>
        <Text style={styles.groupTotalValue}>
          {formatAmount(groupSum)} DT
        </Text>
      </View>
    </View>
  );
})}
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL GÉNÉRAL DES RECETTES</Text>
          <Text style={styles.totalValue}>{formatAmount(totalGeneral)} DT</Text>
        </View>

        <View style={styles.footer} fixed>
          <View>
            <Text style={styles.footerText}>
              Généré le {moment().format("DD/MM/YYYY HH:mm")} par {companyInfo.name}
            </Text>
          </View>
          <View>
            <Text style={styles.pageNumber} render={({ pageNumber, totalPages }) => `Page ${pageNumber} sur ${totalPages}`} />
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default TrésoreriePDF;