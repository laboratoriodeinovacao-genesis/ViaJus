import { StyleSheet } from '@react-pdf/renderer';

export const commonStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.4,
  },
  headerBox: {
    border: '1px solid black',
    padding: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 9,
    marginTop: 2,
    fontStyle: 'italic',
  },
  textBlock: {
    textAlign: 'justify',
    marginBottom: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    marginBottom: 2,
  },
  label: {
    marginBottom: 2,
  },
  fieldValue: {
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 2,
  },
  fieldUnderline: {
    borderBottomWidth: 0.5,
    borderBottomColor: 'black',
  },
  checkbox: {
    marginHorizontal: 2,
    fontSize: 10,
  },
  signatureArea: {
    marginTop: 30,
    alignItems: 'center',
  },
  signatureLine: {
    width: 400,
    borderBottomWidth: 1,
    marginTop: 25,
    marginBottom: 5,
  },
  centerBold: {
    fontSize: 12, 
    fontWeight: 'bold', 
    textDecoration: 'underline',
    marginTop: 15,
    marginBottom: 15,
    textAlign: 'center',
  },
  smallText: {
    fontSize: 9,
  },
  italic: {
    fontStyle: 'italic',
  }
});
